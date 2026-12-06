"""Fictional fixtures, temporary databases, local application and HTTP tests only."""
import concurrent.futures
import json
import os
import sqlite3
import subprocess
import sys
import tempfile
import time
import unittest
import uuid
from datetime import date,timedelta
from pathlib import Path
from unittest.mock import patch

from app import create_app
import otp
import store
import sync

O='http://127.0.0.1:59415'
H={'Origin':O}
NEXT=(date.fromisoformat(store.today())+timedelta(days=2)).isoformat()
class Visits(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.path=Path(self.temp.name)/'test.sqlite3'
        self.app=create_app(self.path,'test',O,'x'*48)
        self.c=self.app.test_client()
        self.db=store.connect(self.path)
        self.addCleanup(self.db.close)
        store.save_settings(self.db,dict(reservation_enabled=True,processor='测试单位',contact='虚构联系渠道',recipients='测试人员',privacy_version='test-1',sla_hours=24,success_message='测试回执',max_party=20,daily_limit=200,retention_days=3,dates=[NEXT],questionnaire_enabled=True))
    def post(self,url,data,client=None):
        return (client or self.c).post(url,json=data,headers=H)
    def form(self):
        challenge=self.c.get('/api/challenge').json
        return dict(name=' 虚构·测试 ',phone='13800000000',party=5,visit_date=NEXT,slot='17:43',token=challenge['token'],request_key=uuid.uuid4().hex,privacy_version='test-1',consent=True,age_confirmed=True)
    def login(self,name='operator',role='admin'):
        store.account(self.db,name,'fictional-only-test-password',role)
        c=self.app.test_client()
        self.assertEqual(self.post('/api/login',dict(username=name,password='fictional-only-test-password'),c).status_code,200)
        return c
    def test_persist_and_atomic_retry(self):
        form=self.form()
        def send(i):
            with self.app.test_client() as c:
                r=self.post('/api/visits',form,c)
                return r.status_code,r.json['id']
        with concurrent.futures.ThreadPoolExecutor(8) as pool:
            responses=list(pool.map(send,range(8)))
        self.assertEqual(sum(s==201 for s,_ in responses),1)
        self.assertEqual(len(set(r for _,r in responses)),1)
        row=self.db.execute('SELECT * FROM reservations').fetchone()
        self.assertEqual((row['name'],row['party'],row['consent_at'],row['age_confirmed']),('虚构·测试',5,row['submitted_at'],1))
        self.assertEqual(self.db.execute('SELECT count(*) FROM sync_jobs').fetchone()[0],1)
        self.assertEqual(self.post('/api/visits',{**form,'party':6}).status_code,409)
    def test_validation(self):
        form=self.form()
        for key,value in [('name',' '),('phone','bad'),('party',5.2),('party',True),('party',0),('slot',''),('visit_date','2001-01-01'),('visit_date',''),('consent',False),('age_confirmed',False),('slot','24:00'),('privacy_version','old')]:
            with self.subTest(key=key,value=value):
                self.assertIn(self.post('/api/visits',{**form,key:value}).status_code,(400,409))
        self.assertEqual(self.db.execute('SELECT count(*) FROM reservations').fetchone()[0],0)
    def test_free_time_and_challenge_reuse(self):
        f=self.form()
        self.assertEqual(self.post('/api/visits',f).status_code,201)
        self.assertEqual(self.post('/api/visits',{**f,'request_key':uuid.uuid4().hex}).status_code,400)
        store.save_settings(self.db,{'daily_limit':5})
        self.assertEqual(self.post('/api/visits',{**self.form(),'party':28,'slot':'00:03','visit_date':store.today()}).status_code,201)
    def test_submit_rate_limit(self):
        for _ in range(30):
            self.assertEqual(self.post('/api/visits',{}).status_code,400)
        self.assertEqual(self.post('/api/visits',self.form()).status_code,429)

    def test_db_failure(self):
        self.db.execute("CREATE TRIGGER no_space BEFORE INSERT ON reservations BEGIN SELECT RAISE(ABORT,'simulated storage error'); END")
        f=self.form()
        self.assertEqual(self.post('/api/visits',f).status_code,503)
        self.assertEqual(self.db.execute('SELECT count(*) FROM sync_jobs').fetchone()[0],0)
        self.db.execute('DROP TRIGGER no_space')
        self.assertEqual(self.post('/api/visits',f).status_code,201)
    def test_shutdown_and_permissions(self):
        f=self.form()
        for path in ('/api/manage/list','/api/manage/update','/api/manage/export','/api/manage/item','/api/manage/delete','/api/manage/settings','/api/manage/revoke'):
            self.assertEqual(self.post(path,{}).status_code,401)
        self.assertEqual(self.c.get('/api/manage/settings').status_code,401)
        self.assertIn('登录'.encode(),self.c.get('/admin').data)
        for url in ('/test.sqlite3','/server/app.py','/.env','/api/visits','/api/visits/anything'):
            self.assertIn(self.c.get(url).status_code,(404,405))
        self.assertEqual(self.c.post('/api/visits',json=f).status_code,403)
        store.save_settings(self.db,{'reservation_enabled':False})
        self.assertEqual(self.post('/api/visits',f).status_code,403)
        self.assertFalse(self.c.get('/api/config').json['enabled'])
    @patch.dict(os.environ, {"FEISHU_FOLLOWUP_OWNER":"admin"})
    def test_follow_revoke_erase(self):
        rid=self.post('/api/visits',self.form()).json['id']
        admin=self.login()
        t=self.login('teacher1','teacher')
        other=self.login('teacher2','teacher')
        listing=self.post('/api/manage/list',{},t).json
        self.assertEqual(listing['rows'][0]['phone'],'138****0000')
        item=self.post('/api/manage/item',{'id':rid},t).json
        self.assertEqual(item['phone'],'13800000000')
        item.update(status='已联系',contact_at=NEXT+'T09:10',teacher='teacher1',notes='虚构演练')
        self.assertEqual(self.post('/api/manage/update',item,t).status_code,200)
        self.assertEqual(self.post('/api/manage/update',item,t).status_code,409)
        self.assertEqual(self.post('/api/manage/item',{'id':rid},other).status_code,404)
        self.assertEqual(self.post('/api/manage/export',{},t).status_code,403)
        self.assertEqual(self.post('/api/manage/export',{},admin).status_code,200)
        self.post('/api/manage/revoke',{'username':'teacher1'},admin)
        self.assertEqual(self.post('/api/manage/list',{},t).status_code,401)
        item=self.post('/api/manage/item',{'id':rid},admin).json
        self.assertEqual(self.post('/api/manage/update',{**item,'name':'Fictional Tester'},admin).status_code,200)
        self.assertEqual(self.post('/api/manage/delete',{'id':rid},admin).status_code,200)
        self.assertEqual(self.db.execute('SELECT count(*) FROM reservations').fetchone()[0],0)
    def test_restore_and_expiry(self):
        rid=self.post('/api/visits',self.form()).json['id']
        runner=str(Path(__file__).parent/'run.py')
        copy=Path(self.temp.name)/'backup.db'
        restored=Path(self.temp.name)/'restored.db'
        for cmd,target in [('backup',self.path),('restore',restored)]:
            subprocess.run([sys.executable,runner,cmd,'--file',str(copy)],env={**os.environ,'DATABASE_PATH':str(target),'CAMPUS_ENV':'test'},check=True)
        db=store.connect(restored)
        try:
            self.assertEqual(db.execute('SELECT id FROM reservations').fetchone()[0],rid)
            self.assertEqual(db.execute('PRAGMA integrity_check').fetchone()[0],'ok')
            db.execute('UPDATE reservations SET delete_after=0')
            store.maintain(db)
            self.assertEqual(db.execute('SELECT count(*) FROM reservations').fetchone()[0],0)
        finally:
            db.close()
    def test_mfa_replay_and_erased_restore(self):
        rid=self.post('/api/visits',self.form()).json['id']
        factor=otp.new_secret()
        store.account(self.db,'operator','fictional-only-test-password','admin',factor)
        creds=dict(username='operator',password='fictional-only-test-password',otp='bad')
        self.assertEqual(self.post('/api/login',creds).status_code,401)
        creds['otp']=otp.code(factor,int(time.time())//30)
        self.assertEqual(self.post('/api/login',creds).status_code,200)
        self.assertEqual(self.post('/api/login',creds).status_code,401)
        runner=str(Path(__file__).parent/'run.py')
        backup=self.path.parent/'prior.db'
        restored=self.path.parent/'clean.db'
        env={**os.environ,'DATABASE_PATH':str(self.path),'CAMPUS_ENV':'test'}
        subprocess.run([sys.executable,runner,'backup','--file',str(backup)],env=env,check=True)
        self.assertEqual(self.post('/api/manage/delete',{'id':rid}).status_code,200)
        env['DATABASE_PATH']=str(restored)
        subprocess.run([sys.executable,runner,'restore','--file',str(backup),'--erasures',str(self.path)+'.erasures'],env=env,check=True)
        recovered=store.connect(restored)
        try:
            self.assertEqual(recovered.execute('SELECT count(*) FROM reservations').fetchone()[0],0)
            self.assertEqual(recovered.execute('SELECT count(*) FROM sessions').fetchone()[0],0)
        finally:
            recovered.close()

    def test_production_intent_without_calendar(self):
        origin = 'https://campus.invalid'
        path = Path(self.temp.name)/'isolated-approvals.db'
        client = create_app(path,'production',origin,'x'*48).test_client()
        db = store.connect(path)
        self.addCleanup(db.close)
        store.save_settings(db,dict(reservation_enabled=True,notifications_enabled=True,
            notification_chat_id='fixture-group',recipients='测试老师',processor='测试方',contact='虚构联系渠道',
            privacy_version='reviewed14',retention_days=1,sla_hours=24))
        env = {k:'1' for k in ('CAMPUS_PUBLIC_ENABLED','SCHOOL_RELEASE_APPROVED','RESERVATION_ENABLED',
            'ADMISSIONS_NOTIFICATION_ENABLED','SCHOOL_PRIVACY_APPROVED','PRIVATE_TABLE_VERIFIED','OPERATIONS_VERIFIED')}
        env.update({k:'fixture' for k in ('FEISHU_APP_ID','FEISHU_APP_SECRET','FEISHU_BASE_TOKEN','FEISHU_TABLE_ID')})
        env.update(FEISHU_PRIVATE_TABLE_URL='https://example.invalid/private',CONTACT_SLA_HOURS='24',
            BACKUP_RETENTION_DAYS='7',PRIVACY_POLICY_VERSION='reviewed14')
        with patch.dict(os.environ,env,clear=True):
            get = lambda: client.get('/api/config',base_url=origin).json
            self.assertTrue(get()['enabled'])
            self.assertNotIn('dates',get())
            os.environ['CONTACT_SLA_HOURS']='0'
            self.assertFalse(get()['enabled'])
            os.environ['CONTACT_SLA_HOURS']='24'
            os.environ['PRIVATE_TABLE_VERIFIED']='0'
            self.assertFalse(get()['enabled'])

    def test_survey_and_production_gate(self):
        f={'topic':'校园建筑','key':uuid.uuid4().hex}
        for _ in range(2):
            self.assertEqual(self.post('/api/survey',f).status_code,200)
        self.assertEqual(self.db.execute('SELECT count FROM surveys').fetchone()[0],1)
        prod=create_app(Path(self.temp.name)/'isolated-prod.db','production','https://campus.invalid','x'*48)
        c=prod.test_client()
        self.assertEqual(c.get('/',base_url='https://campus.invalid').status_code,403)
        self.assertFalse(c.get('/api/config',base_url='https://campus.invalid').json['enabled'])
        self.assertEqual(c.get('/admin',base_url='https://campus.invalid').status_code,200)

if __name__=='__main__':
    unittest.main()
