import csv
import hashlib
import hmac
import io
import json
import os
import re
import secrets
import sqlite3
import unicodedata
import uuid
from datetime import date, datetime
from pathlib import Path
from urllib.parse import urlsplit

from flask import Flask, abort, g, jsonify, redirect, render_template, request, send_from_directory, Response
from itsdangerous import URLSafeTimedSerializer, BadSignature
from werkzeug.exceptions import HTTPException
from werkzeug.security import check_password_hash, generate_password_hash

import store
import otp
import sync

ROOT = Path(__file__).resolve().parents[1]
TOPICS = ['校园建筑','专业与课程','校园生活','参访安排']
CONSENT = '我确认学生已满14周岁，已阅读个人信息保护说明并同意用于本次参访联系与安排。'
SUCCESS = '24小时内会有招生办老师联系您，请保持联系！'
DUMMY = generate_password_hash(secrets.token_urlsafe(32),method='pbkdf2:sha256:800000')

def require(ok,message,code=400):
    if not ok:
        abort(code,description=message)

def notice(s):
    return dict(processor=s['processor'],contact=s['contact'],recipients=s['recipients'],retention_days=s['retention_days'],
                version=s['privacy_version'],consent=CONSENT,
                purpose='收集学生姓名、联系电话、参访人数及意向日期和时段，用于上海中华职业技术学院校园参访联系及安排。未经授权不会向其他访客公开。经授权的招生工作人员在私密登记表跟进。到期删除，您可通过下列渠道申请查阅、更正或删除。')

def validate_settings(changes):
    require(isinstance(changes,dict) and changes and set(changes)<=set(store.DEFAULTS),'设置字段无效')
    for k,v in changes.items():
        default=store.DEFAULTS[k]
        require(type(v) is type(default),'设置类型错误 '+k)
        if isinstance(v,str):
            require(len(v)<=400 and not any(ord(c)<32 for c in v),'设置文字过长或含控制字符')
        elif type(v) is int:
            require(0<=v<=({'retention_days':3650,'sla_hours':720,'reminder_hours':720}.get(k,100000)),'数字超出范围')

def valid_date(value):
    try:
        return date.fromisoformat(value).isoformat()==value
    except (ValueError,TypeError):
        return False

def identity(data):
    name=data.get('name')
    phone=data.get('phone')
    require(isinstance(name,str) and isinstance(phone,str),'请填写姓名与手机号')
    name=unicodedata.normalize('NFC',name.strip())
    require(1<=len(name)<=60 and any(c.isalpha() for c in name) and all(unicodedata.category(c)[0] in 'LM' or c in " ·•.'’-‐" for c in name),'请填写有效姓名，最多 60 字')
    require(len(phone)<=32 and re.fullmatch(r'[+0-9() -]+',phone),'请填写有效的联系电话')
    phone=re.sub(r'[ ()-]','',phone)
    require(re.fullmatch(r'\+?[0-9]{7,15}',phone),'联系电话应包含 7 至 15 位数字')
    return name,phone

def create_app(db_path,mode='review',origin='http://127.0.0.1:59413',secret=None,public_dir=None):
    require(mode in ('review','test','production'),'运行环境无效')
    public=Path(public_dir or ROOT/'实时').resolve()
    public_files=frozenset((ROOT/'deploy/public-files.txt').read_text(encoding='utf-8').splitlines())
    path=Path(db_path).expanduser().resolve()
    if public==path or public in path.parents:
        raise ValueError('数据库必须位于静态目录外')
    prod=mode=='production'
    if prod and (not secret or len(secret)<32 or not origin.startswith('https://')):
        raise ValueError('请设置正式 HTTPS 来源与独立强密钥')
    store.initialize(path)
    app=Flask(__name__,static_folder=None)
    app.config.update(MAX_CONTENT_LENGTH=16384,SECRET_KEY=secret or secrets.token_urlsafe(48))
    signer=URLSafeTimedSerializer(app.secret_key,salt='visit')
    def flag(key):
        return os.environ.get(key)=='1'
    def public_on():
        return not prod or (flag('CAMPUS_PUBLIC_ENABLED') and flag('SCHOOL_RELEASE_APPROVED'))
    def live(s):
        approved=mode=='test' or (prod and all(flag(k) for k in ('SCHOOL_RELEASE_APPROVED','RESERVATION_ENABLED','ADMISSIONS_NOTIFICATION_ENABLED','SCHOOL_PRIVACY_APPROVED','PRIVATE_TABLE_VERIFIED','OPERATIONS_VERIFIED')) and s['notifications_enabled'] and s['notification_chat_id'] and all(os.getenv(k) for k in ('FEISHU_APP_ID','FEISHU_APP_SECRET','FEISHU_BASE_TOKEN','FEISHU_TABLE_ID')) and (os.getenv('FEISHU_PRIVATE_TABLE_URL') or os.getenv('ADMISSIONS_ADMIN_URL')) and s['sla_hours']==24 and os.getenv('CONTACT_SLA_HOURS')=='24' and os.getenv('BACKUP_RETENTION_DAYS','').isdigit() and 1<=int(os.environ['BACKUP_RETENTION_DAYS'])<=365 and s['privacy_version']==os.getenv('PRIVACY_POLICY_VERSION'))
        return bool(public_on() and approved and s['reservation_enabled'] and s['processor'] and s['contact'] and s['privacy_version'] and s['recipients'] and s['retention_days'])
    def survey_on(s):
        return public_on() and s['questionnaire_enabled'] and (mode=='test' or (prod and flag('SCHOOL_RELEASE_APPROVED') and flag('QUESTIONNAIRE_ENABLED')))
    def db():
        if 'db' not in g:
            g.db=store.connect(path)
        return g.db
    @app.teardown_appcontext
    def close_db(exc):
        if 'db' in g:
            g.db.close()
    @app.before_request
    def check():
        if request.method not in ('GET','HEAD','POST'):
            abort(405)
        if prod:
            require(request.host.lower()==urlsplit(origin).netloc.lower(),'来源无效',403)
        if request.method=='POST':
            require(request.headers.get('Origin')==origin and request.is_json,'提交来源无效',403)
    @app.after_request
    def headers(res):
        res.headers.update({'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY','Cache-Control':'no-store',
                            'Content-Security-Policy':"default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob:; connect-src 'self' blob: data:; worker-src 'self' blob:; font-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"})
        if request.endpoint=='assets' and res.status_code in (200,206,304) and request.path.endswith(('.glb','.bin','.jpg','.png','.m4a','.svg')):
            res.headers['Cache-Control']='public, max-age=31536000, immutable' if re.fullmatch(r'/texture-[0-9a-f]{16}\.(jpg|png)',request.path) else 'public, max-age=0, must-revalidate'
        return res
    @app.errorhandler(HTTPException)
    def http_error(e):
        return jsonify(error=e.description),e.code
    @app.errorhandler(Exception)
    def service_error(e):
        app.logger.error('service error %s',type(e).__name__)
        return jsonify(error='服务暂时不可用，请稍后重试。'),503
    def payload():
        d=request.get_json()
        require(type(d) is dict,'请求格式无效')
        return d
    def rate(bucket,cap,seconds):
        # The reverse proxy replaces the client header. Direct local tests use the peer.
        ip=request.headers.get('X-Campus-Client',request.remote_addr) if prod else request.remote_addr
        key=hmac.new(app.secret_key.encode(),(bucket+str(ip)).encode(),hashlib.sha256).hexdigest()
        t=store.now()
        with store.transaction(db()):
            row=db().execute('SELECT * FROM limits WHERE bucket=?',(key,)).fetchone()
            if row and row['expires']>t:
                require(row['count']<cap,'操作频繁，请稍后再试',429)
                db().execute('UPDATE limits SET count=count+1 WHERE bucket=?',(key,))
            else:
                db().execute('INSERT OR REPLACE INTO limits VALUES (?,1,?)',(key,t+seconds))
    def user(admin=False):
        token=store.digest(request.cookies.get('campus_session',''))
        row=db().execute('SELECT a.* FROM accounts a JOIN sessions s USING(username) WHERE s.token=? AND s.expires>? AND a.active=1',(token,store.now())).fetchone()
        require(row,'请先登录',401)
        require(not admin or row['role']=='admin','需要管理员权限',403)
        return row
    def scoped(who,rid):
        row=db().execute('SELECT * FROM reservations WHERE id=?',(rid,)).fetchone()
        require(row and (who['role']=='admin' or row['teacher'] in ('',who['username'])),'无此授权记录',404)
        return row
    @app.get('/health')
    def health():
        db().execute('SELECT 1 FROM reservations LIMIT 1')
        return jsonify(ok=True,release=14)
    @app.get('/api/config')
    def config():
        s=store.settings(db())
        return jsonify(mode=mode,enabled=live(s),questionnaire=survey_on(s),today=store.today(),topics=TOPICS,
                       policy=notice(s))
    @app.get('/api/challenge')
    def challenge():
        require(live(store.settings(db())),'预约暂未开放',403)
        rate('challenge',60,600)
        return jsonify(token=signer.dumps(secrets.token_hex(16)))
    @app.post('/api/visits')
    def submit():
        rate('visit',30,600)
        data=payload()
        name,phone=identity(data)
        party,day,slot=data.get('party'),data.get('visit_date'),data.get('slot')
        require(data.get('consent') is True and data.get('age_confirmed') is True,'请确认年龄及个人信息保护说明')
        require(not data.get('website'),'提交无效')
        key=data.get('request_key','')
        require(isinstance(key,str) and re.fullmatch('[a-f0-9-]{32,36}',key),'提交凭证无效')
        digest=store.digest(key)
        signature=hmac.new(key.encode(),json.dumps([name,phone,party,day,slot,data.get('privacy_version')],ensure_ascii=False).encode(),'sha256').hexdigest()
        with store.transaction(db()):
            s=store.settings(db())
            require(live(s),'预约暂未开放',403)
            existing=db().execute('SELECT id,fingerprint FROM reservations WHERE request_key=?',(digest,)).fetchone()
            if existing:
                require(hmac.compare_digest(existing['fingerprint'],signature),'本次提交已处理，请重新打开申请',409)
                return jsonify(id=existing['id'],message=SUCCESS)
            require(data.get('privacy_version')==s['privacy_version'],'隐私说明已更新，请重新阅读',409)
            require(type(party) is int and 1<=party<=2147483647,'请填写有效的参访人数')
            require(valid_date(day) and day>=store.today(),'请选择今天或以后的日期')
            require(isinstance(slot,str) and re.fullmatch(r'(?:[01][0-9]|2[0-3]):[0-5][0-9]',slot),'请选择有效的参访时间')
            try:
                nonce=signer.loads(data.get('token',''),max_age=900)
            except (BadSignature,TypeError):
                abort(400,description='提交凭证过期，请再次提交')
            require(isinstance(nonce,str) and not db().execute('SELECT 1 FROM used_challenges WHERE token=?',(nonce,)).fetchone(),'请重新提交')
            db().execute('INSERT INTO used_challenges VALUES (?,?)',(nonce,store.now()+900))
            rid=uuid.uuid4().hex
            t=store.now()
            db().execute('''INSERT INTO reservations(id,name,phone,party,visit_date,slot,submitted_at,privacy_version,consent_at,age_confirmed,policy_snapshot,request_key,fingerprint,status,updated_at,delete_after)
                VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)''',(rid,name,phone,party,day,slot,t,s['privacy_version'],t,1,json.dumps(notice(s),ensure_ascii=False),digest,signature,store.STATUS[0],t,t+86400*s['retention_days']))
            sync.enqueue(db(),rid,'create')
        return jsonify(id=rid,message=SUCCESS),201
    @app.post('/api/survey')
    def survey():
        require(survey_on(store.settings(db())),'问卷暂未开放',403)
        rate('survey',12,3600)
        d=payload()
        require(d.get('topic') in TOPICS and re.fullmatch('[a-f0-9-]{32,36}',str(d.get('key',''))),'请选一个主题')
        with store.transaction(db()):
            added=db().execute('INSERT OR IGNORE INTO survey_receipts VALUES (?,?)',(store.digest(d['key']),store.now()+86400)).rowcount
            if added:
                db().execute('INSERT INTO surveys VALUES (?,1) ON CONFLICT(topic) DO UPDATE SET count=count+1',(d['topic'],))
        return jsonify(ok=True)
    @app.get('/admin')
    def admin_page():
        try:
            who=user()
        except HTTPException:
            return render_template('login.html',mfa=prod)
        return render_template('admin.html',admin=who['role']=='admin',username=who['username'],statuses=store.STATUS)
    @app.post('/api/login')
    def login():
        rate('login',12,900)
        d=payload()
        username=d.get('username','')
        password=d.get('password','')
        require(isinstance(username,str) and isinstance(password,str) and len(password)<=512,'登录失败',401)
        r=db().execute('SELECT * FROM accounts WHERE username=?',(username,)).fetchone()
        ok=check_password_hash(r['password'] if r else DUMMY,password)
        if not (ok and r and r['active']):
            store.audit(db(),'anonymous','login denied')
            abort(401,description='账号或密码无效')
        token=secrets.token_urlsafe(40)
        with store.transaction(db()):
            active=db().execute('SELECT password FROM accounts WHERE username=? AND active=1',(username,)).fetchone()
            require(active and active[0]==r['password'],'账号已更新，请重新登录',401)
            factor=db().execute('SELECT * FROM second_factors WHERE username=?',(username,)).fetchone()
            if prod or factor:
                step=otp.verify(factor['secret'],d.get('otp',''),factor['last_step']) if factor else None
                require(step is not None,'动态验证码无效',401)
                db().execute('UPDATE second_factors SET last_step=? WHERE username=?',(step,username))
            db().execute('INSERT INTO sessions VALUES (?,?,?)',(store.digest(token),username,store.now()+4*3600))
            store.audit(db(),username,'login')
        res=jsonify(ok=True)
        res.set_cookie('campus_session',token,secure=prod,httponly=True,samesite='Strict',max_age=4*3600)
        return res
    @app.post('/api/logout')
    def logout():
        db().execute('DELETE FROM sessions WHERE token=?',(store.digest(request.cookies.get('campus_session','')),))
        res=jsonify(ok=True)
        res.delete_cookie('campus_session')
        return res
    def filtered(d,who):
        cond,params=['1=1'],[]
        if who['role']!='admin':
            cond.append("teacher IN ('',?)")
            params.append(who['username'])
        for key in ('status','visit_date'):
            if d.get(key):
                cond.append(key+'=?')
                params.append(d[key])
        if d.get('search'):
            cond.append('(instr(name,?)>0 OR instr(phone,?)>0 OR id=?)')
            params.extend([d['search']]*3)
        return ' WHERE '+' AND '.join(cond),params
    @app.post('/api/manage/list')
    def listing():
        who=user()
        d=payload()
        clause,params=filtered(d,who)
        offset=d.get('offset',0)
        require(type(offset) is int and offset>=0,'分页无效')
        rows=db().execute('SELECT id,name,party,visit_date,slot,status,teacher,sheet_state,notify_state,substr(phone,1,3)||\'****\'||substr(phone,-4) AS phone FROM reservations'+clause+' ORDER BY submitted_at DESC,id LIMIT 50 OFFSET ?',(*params,offset)).fetchall()
        stats=db().execute("""SELECT count(*) total,coalesce(sum(party),0) people,count(case when status='待联系' then 1 end) waiting,count(case when status in ('已确认','已确认参访') then 1 end) confirmed,count(case when status in ('已参观','已完成参访') then 1 end) completed,count(case when date(submitted_at,'unixepoch','+8 hours')=? then 1 end) new_today,count(case when sheet_state!='synced' or notify_state not in ('sent','disabled') then 1 end) pending FROM reservations"""+clause,(store.today(),*params)).fetchone()
        store.audit(db(),who['username'],'search/list')
        return jsonify(rows=[dict(r) for r in rows],stats=dict(stats))
    @app.post('/api/manage/item')
    def item():
        who=user()
        r=scoped(who,payload().get('id'))
        store.audit(db(),who['username'],'view contact',r['id'])
        keys='id name phone party visit_date slot status teacher notes contact_at confirmed_at updated_at submitted_at revision sheet_state notify_state'.split()
        return jsonify({k:r[k] for k in keys})
    @app.post('/api/manage/update')
    def update():
        who=user()
        d=payload()
        with store.transaction(db()):
            row=scoped(who,d.get('id'))
            require(d.get('revision')==row['revision'] and d.get('updated_at')==row['updated_at'],'记录已变化，请重新打开',409)
            status,teacher=d.get('status'),d.get('teacher','')
            require(status in store.STATUS,'状态无效')
            if os.getenv('FEISHU_FOLLOWUP_OWNER','sheet')=='sheet':
                require(all(d.get(k,'')==row[k] for k in ('status','teacher','contact_at','confirmed_at','notes')),'跟进字段由授权飞书表格维护',409)
            elif who['role']=='teacher':
                require(teacher in ('',who['username']),'只能跟进本人负责的申请',403)
                teacher=who['username']
            if teacher and teacher!=row['teacher']:
                require(db().execute('SELECT 1 FROM accounts WHERE username=? AND active=1',(teacher,)).fetchone(),'跟进人员必须为有效账号')
            notes=d.get('notes','')
            require(isinstance(notes,str) and len(notes)<=1000,'备注最多 1000 字')
            for k in ('contact_at','confirmed_at'):
                v=d.get(k,'')
                try:
                    require(v=='' or datetime.strptime(v,'%Y-%m-%dT%H:%M').strftime('%Y-%m-%dT%H:%M')==v,'日期时间格式无效')
                except (ValueError,TypeError):
                    abort(400,description='日期时间无效')
            name,phone=identity(d)
            if (name,phone)!=(row['name'],row['phone']):
                require(who['role']=='admin','更正身份信息需要管理员权限',403)
            db().execute('UPDATE reservations SET name=?,phone=?,status=?,teacher=?,notes=?,contact_at=?,confirmed_at=?,updated_at=?,revision=revision+1 WHERE id=?',(name,phone,status,teacher,notes,d.get('contact_at',''),d.get('confirmed_at',''),store.now(),row['id']))
            sync.enqueue(db(),row['id'],'correct')
            store.audit(db(),who['username'],'update',row['id'])
        return jsonify(ok=True)
    @app.post('/api/manage/delete')
    def delete():
        who=user(True)
        with store.transaction(db()):
            rid=scoped(who,payload().get('id'))['id']
            store.erase(db(),rid)
            store.audit(db(),who['username'],'delete',rid)
        return jsonify(ok=True)
    @app.post('/api/manage/export')
    def export():
        who=user(True)
        clause,params=filtered(payload(),who)
        out=io.StringIO()
        writer=csv.writer(out)
        writer.writerow(['编号','学生姓名','电话','人数','意向日期','时段','跟进状态','负责老师'])
        for row in db().execute('SELECT id,name,phone,party,visit_date,slot,status,teacher FROM reservations'+clause,params):
            writer.writerow([("'"+str(v)) if str(v).lstrip().startswith(('=','+','-','@')) else v for v in row])
        store.audit(db(),who['username'],'export')
        return Response('\ufeff'+out.getvalue(),mimetype='text/csv',headers={'Content-Disposition':'attachment; filename=visits.csv'})
    @app.get('/api/manage/settings')
    def get_settings():
        user(True)
        ops=dict(failed_logins_day=db().execute("SELECT count(*) FROM audit WHERE action='login denied' AND at>=?",(store.now()-86400,)).fetchone()[0],
                 retry_jobs=db().execute("SELECT count(*) FROM sync_jobs WHERE state='pending' AND attempts>0").fetchone()[0],
                 needs_review=db().execute("SELECT count(*) FROM sync_jobs WHERE state='review'").fetchone()[0])
        return jsonify(operations=ops,settings=store.settings(db()),accounts=[dict(r) for r in db().execute('SELECT username,role,active FROM accounts')],survey=[dict(r) for r in db().execute('SELECT * FROM surveys')])
    @app.post('/api/manage/settings')
    def update_settings():
        who=user(True)
        changes=payload()
        validate_settings(changes)
        with store.transaction(db()):
            old=store.settings(db())
            if any(k in changes and changes[k]!=old[k] for k in ('processor','recipients','contact','retention_days')) and old['privacy_version']:
                require(changes.get('privacy_version') and changes['privacy_version']!=old['privacy_version'],'更新隐私条款需同时更换版本号')
            store.save_settings(db(),changes)
            store.audit(db(),who['username'],'configure')
        return jsonify(ok=True)
    @app.post('/api/manage/revoke')
    def revoke():
        who=user(True)
        name=payload().get('username')
        require(isinstance(name,str) and name!=who['username'],'请选择其他账号')
        with store.transaction(db()):
            db().execute('UPDATE accounts SET active=0 WHERE username=?',(name,))
            db().execute('DELETE FROM sessions WHERE username=?',(name,))
            store.audit(db(),who['username'],'revoke',name)
        return jsonify(ok=True)
    @app.get('/')
    @app.get('/<path:asset>')
    def assets(asset='index.html'):
        require(public_on() or asset in ('desk.css','desk.js'),'校园展示尚未发布',403)
        if asset not in public_files or not (public/asset).resolve().is_relative_to(public):
            abort(404)
        return send_from_directory(public,asset,conditional=True)
    return app
