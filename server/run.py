import argparse
import getpass
import re
import json
import os
import secrets
import sys
import sqlite3
from datetime import date,timedelta
from pathlib import Path

import store
import otp

def main():
    os.umask(0o077)
    parser=argparse.ArgumentParser()
    parser.add_argument('action',choices=('serve','user','backup','restore','maintain','init-test','init'))
    parser.add_argument('--username')
    parser.add_argument('--role',choices=('admin','teacher'),default='teacher')
    parser.add_argument('--file',type=Path)
    parser.add_argument('--erasures',type=Path)
    parser.add_argument('--port',type=int,default=59413)
    args=parser.parse_args()
    mode=os.getenv('CAMPUS_ENV','review')
    private=Path.home()/'.campus-phase14'/mode
    path=Path(os.getenv('DATABASE_PATH') or private/'visits.sqlite3').expanduser().resolve()
    root=Path(__file__).resolve().parents[1]
    public=Path(os.getenv('PUBLIC_DIR') or (root/'public' if (root/'public').is_dir() else root/'实时')).resolve()
    if path.is_relative_to(public) or path.is_relative_to(root):
        raise SystemExit('请将数据库放在发布包外的私有目录')
    if mode=='production' and not os.getenv('DATABASE_PATH'):
        raise SystemExit('生产环境必须指定私有持久卷 DATABASE_PATH')
    if args.action=='restore':
        if path.exists() or not args.file or not args.file.is_file():
            raise SystemExit('恢复目标须为新路径，请指定有效备份 --file')
        path.parent.mkdir(exist_ok=True,parents=True,mode=0o700)
        ledger=args.erasures
        if mode=='production' and (not ledger or not ledger.is_file()):
            raise SystemExit('生产恢复须指定独立保管的最新删除流水 --erasures')
        ids=ledger.read_text().splitlines() if ledger else []
        if any(not re.fullmatch('[a-f0-9]{32}',rid) for rid in ids):
            raise SystemExit('删除流水有损坏，请核对完整副本')
        with sqlite3.connect(args.file.resolve().as_uri()+'?mode=ro',uri=True) as src:
            if src.execute('PRAGMA integrity_check').fetchone()[0]!='ok':
                raise SystemExit('备份完整性检查失败')
            existing=src.execute("SELECT value FROM settings WHERE key='_environment'").fetchone()
            if not existing or json.loads(existing[0])!=mode:
                raise SystemExit('备份环境不匹配')
            tmp=path.with_name(path.name+'.restoring-'+secrets.token_hex(4))
            dst=store.connect(tmp)
            try:
                src.backup(dst)
                with store.transaction(dst):
                    dst.execute('DELETE FROM sessions')
                    for rid in set(ids):
                        store.erase(dst,rid,record=False)
                    if mode=='production':
                        dst.execute('UPDATE accounts SET active=0')
                        store.save_settings(dst,dict(reservation_enabled=False,notifications_enabled=False))
                dst.execute('PRAGMA wal_checkpoint(TRUNCATE)')
            finally:
                dst.close()
            Path(str(path)+'.erasures').write_text(''.join(i+'\n' for i in ids))
            os.link(tmp,path)
            tmp.unlink()
        return
    store.initialize(path)
    db=store.connect(path)
    # Refuse to reuse an environment's data in a different environment.
    old=db.execute("SELECT value FROM settings WHERE key='_environment'").fetchone()
    if old and json.loads(old[0])!=mode:
        raise SystemExit('数据库环境标记不一致')
    store.save_settings(db,{'_environment':mode})
    if args.action=='serve':
        from waitress import serve
        from app import create_app
        origin=os.getenv('PUBLIC_ORIGIN') or f'http://127.0.0.1:{args.port}'
        secret=os.getenv('APP_SECRET')
        if mode!='production' and not secret:
            # Keep retries valid across a local review restart.
            loc=path.parent/'review.key'
            if not loc.exists():
                loc.write_text(secrets.token_hex(32))
            secret=loc.read_text()
        app=create_app(path,mode,origin,secret,public)
        db.close()
        print(origin,flush=True)
        serve(app,host='127.0.0.1',port=args.port,threads=12,max_request_body_size=16384,channel_timeout=60)
    elif args.action=='user':
        secret=otp.new_secret() if mode=='production' else None
        if secret:
            if not sys.stdin.isatty() or not sys.stdout.isatty():
                raise SystemExit('请在受控交互终端录入个人账号的动态验证器')
            print('请在本人验证器添加此密钥，并安全保管。',secret)
            if otp.verify(secret,input('输入验证器的六位验证码 '),-1) is None:
                raise SystemExit('验证失败，未建立账号')
        store.account(db,args.username or input('个人账号 '),getpass.getpass('个人密码（至少14位） '),args.role,secret)
    elif args.action=='init-test':
        if mode!='test':
            raise SystemExit('仅独立 test 环境可初始化虚构数据演示')
        if db.execute("SELECT 1 FROM settings WHERE key='privacy_version'").fetchone():
            return
        store.save_settings(db,dict(reservation_enabled=True,questionnaire_enabled=False,processor='独立测试环境',recipients='本机测试人员',contact='本机测试管理员',retention_days=1,privacy_version='TEST-14',sla_hours=24))
    elif args.action=='backup':
        f=args.file.resolve() if args.file else None
        if not f or f.is_relative_to(root) or f.is_relative_to(public) or f.exists():
            raise SystemExit('请指定发布目录外的新备份文件')
        with sqlite3.connect(f) as dst:
            db.backup(dst)
            if dst.execute('PRAGMA integrity_check').fetchone()[0]!='ok':
                raise SystemExit('备份校验失败')
    elif args.action=='maintain':
        store.maintain(db)

if __name__=='__main__':
    main()
