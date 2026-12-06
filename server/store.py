"""Private SQLite store. All callers use a local filesystem with POSIX locking."""
import hashlib
import json
import os
import re
import secrets
import sqlite3
import time
from contextlib import contextmanager
from datetime import datetime, timedelta, timezone
from pathlib import Path

from werkzeug.security import generate_password_hash
import sync

BJ = timezone(timedelta(hours=8))
STATUS = ('待联系','已联系','已确认','已参观','待确认','已确认参访','已完成参访','已取消','无法联系')
SLOTS = ('上午','下午','时间待老师联系确认')
DEFAULTS = dict(reservation_enabled=False, questionnaire_enabled=False, notifications_enabled=False,
                processor='', contact='',
                recipients='', retention_days=0, privacy_version='', sla_hours=0,
                reminder_hours=2, reminder_chat_id='', notification_chat_id='')
SCHEMA = """
CREATE TABLE IF NOT EXISTS settings(key TEXT PRIMARY KEY,value TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS accounts(username TEXT PRIMARY KEY,role TEXT NOT NULL,password TEXT NOT NULL,active INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS second_factors(username TEXT PRIMARY KEY,secret TEXT NOT NULL,last_step INTEGER NOT NULL DEFAULT -1);
CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,username TEXT NOT NULL,expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS reservations(
 id TEXT PRIMARY KEY, name TEXT NOT NULL,phone TEXT NOT NULL,party INTEGER NOT NULL,visit_date TEXT NOT NULL,slot TEXT NOT NULL,
 submitted_at INTEGER NOT NULL, privacy_version TEXT NOT NULL, consent_at INTEGER NOT NULL, age_confirmed INTEGER NOT NULL,
 policy_snapshot TEXT NOT NULL, request_key TEXT UNIQUE NOT NULL, fingerprint TEXT NOT NULL, status TEXT NOT NULL,
 teacher TEXT NOT NULL DEFAULT '',contact_at TEXT NOT NULL DEFAULT '',confirmed_at TEXT NOT NULL DEFAULT '',notes TEXT NOT NULL DEFAULT '',
 updated_at INTEGER NOT NULL,sheet_state TEXT NOT NULL DEFAULT 'pending',notify_state TEXT NOT NULL DEFAULT 'pending',
 revision INTEGER NOT NULL DEFAULT 1, delete_after INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS visits_date ON reservations(visit_date,status);
CREATE TABLE IF NOT EXISTS audit(at INTEGER NOT NULL, actor TEXT NOT NULL, action TEXT NOT NULL, object_id TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS limits(bucket TEXT PRIMARY KEY,count INTEGER NOT NULL,expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS surveys(topic TEXT PRIMARY KEY,count INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS survey_receipts(token TEXT PRIMARY KEY,expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS used_challenges(token TEXT PRIMARY KEY,expires INTEGER NOT NULL);
"""
def now():
    return int(time.time())

def today():
    return datetime.now(BJ).date().isoformat()

def connect(path):
    db = sqlite3.connect(path,timeout=15,isolation_level=None)
    db.row_factory = sqlite3.Row
    db.execute('PRAGMA foreign_keys=ON')
    db.execute('PRAGMA secure_delete=ON')
    return db

def initialize(path):
    path = Path(path)
    path.parent.mkdir(parents=True,mode=0o700,exist_ok=True)
    fd = os.open(path,os.O_CREAT|os.O_WRONLY,0o600)
    os.close(fd)
    db = connect(path)
    try:
        db.execute('PRAGMA journal_mode=WAL')
        version = db.execute('PRAGMA user_version').fetchone()[0]
        if version > 1:
            raise RuntimeError('数据版本较新，请使用匹配的服务版本')
        db.executescript(SCHEMA)
        sync.init(db)
        journal=Path(str(path)+'.erasures')
        fd=os.open(journal,os.O_WRONLY|os.O_CREAT,0o600)
        os.close(fd)
        db.execute('PRAGMA user_version=1')
    finally:
        db.close()

@contextmanager
def transaction(db):
    db.execute('BEGIN IMMEDIATE')
    try:
        yield
        db.commit()
    except BaseException:
        db.rollback()
        raise

def settings(db):
    return {**DEFAULTS, **{r['key']:json.loads(r['value']) for r in db.execute('SELECT * FROM settings')}}

def save_settings(db,changes):
    db.executemany('INSERT OR REPLACE INTO settings VALUES (?,?)',[(k,json.dumps(v,ensure_ascii=False)) for k,v in changes.items()])

def audit(db,actor,action,object_id=''):
    db.execute('INSERT INTO audit VALUES (?,?,?,?)',(now(),actor,action,object_id))

def account(db,username,password,role,otp_secret=None):
    if not 2<=len(username)<=60 or role not in ('admin','teacher') or len(password)<14:
        raise ValueError('个人账号需为 2 至 60 字，密码至少 14 位')
    with transaction(db):
        db.execute('INSERT INTO accounts VALUES (?,?,?,1) ON CONFLICT(username) DO UPDATE SET role=excluded.role,password=excluded.password,active=1',
                   (username,role,generate_password_hash(password,method='pbkdf2:sha256:800000')))
        db.execute('DELETE FROM sessions WHERE username=?',(username,))
        db.execute('DELETE FROM second_factors WHERE username=?',(username,))
        if otp_secret:
            db.execute('INSERT INTO second_factors(username,secret) VALUES (?,?)',(username,otp_secret))
        audit(db,'operator','account issued',username)

def digest(text):
    return hashlib.sha256(text.encode()).hexdigest()

def erase(db,rid,record=True):
    # Replicate this non-PII intent journal with backups. Persist the deletion
    # intent first so restoring an earlier backup cannot resurrect the contact.
    if record:
        path=db.execute('PRAGMA database_list').fetchone()['file']
        with open(path+'.erasures','a',encoding='ascii') as stream:
            stream.write(rid+'\n')
            stream.flush()
            os.fsync(stream.fileno())
    sync.enqueue(db,rid,'delete')
    db.execute('DELETE FROM reservations WHERE id=?',(rid,))

def maintain(db):
    with transaction(db):
        for row in db.execute('SELECT id FROM reservations WHERE delete_after<=?',(now(),)).fetchall():
            erase(db,row[0])
            audit(db,'system','retention',row[0])
        for table in ('sessions','limits','survey_receipts','used_challenges'):
            db.execute('DELETE FROM '+table+' WHERE expires<=?',(now(),))
        db.execute('DELETE FROM audit WHERE at<?',(now()-180*86400,))
