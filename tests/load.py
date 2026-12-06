"""Loopback-only benchmark with independent synthetic visitors and a real Waitress listener."""
import concurrent.futures
import http.client
import json
import secrets
import statistics
import sys
import tempfile
import threading
import time
import uuid
from datetime import date,timedelta
from pathlib import Path
from urllib.parse import urlsplit
from waitress import create_server
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'server'))
from app import create_app
import store

def pct(xs,p):
    return round(sorted(xs)[min(len(xs)-1,int(len(xs)*p))],2)

def batch(n):
    with tempfile.TemporaryDirectory() as tmp:
        path=Path(tmp)/'load.sqlite3'
        origin='http://127.0.0.1'
        app=create_app(path,'test',origin,'a'*48)
        day=(date.fromisoformat(store.today())+timedelta(days=2)).isoformat()
        db=store.connect(path)
        store.save_settings(db,dict(reservation_enabled=True,processor='虚构单位',contact='演练',recipients='测试',privacy_version='T',max_party=10,daily_limit=300,retention_days=1,dates=[day]))
        def local_gateway(env,respond):
            # Only this temporary isolated WSGI fixture accepts a synthetic visitor identity.
            env['REMOTE_ADDR']='192.0.2.'+str(int(env.pop('HTTP_X_TEST_VISITOR','0')))
            return app(env,respond)
        server=create_server(local_gateway,host='127.0.0.1',port=0,threads=12,connection_limit=250,backlog=256)
        thread=threading.Thread(target=server.run,daemon=True);thread.start()
        barrier=threading.Barrier(n,timeout=60)
        def visitor(i):
            conn=http.client.HTTPConnection('127.0.0.1',server.effective_port,timeout=45)
            headers={'X-Test-Visitor':str(i),'Origin':origin,'Content-Type':'application/json'}
            try:
                before=time.perf_counter()
                conn.request('GET','/',headers=headers);resp=conn.getresponse();resp.read();assert resp.status==200
                elapsed=(time.perf_counter()-before)*1000
                conn.request('GET','/api/challenge',headers=headers);r=json.load(conn.getresponse())
                f=dict(name='虚构压测',phone='13800000000',party=1,slot='22:49',visit_date=day,request_key=uuid.uuid4().hex,token=r['token'],consent=True,age_confirmed=True,privacy_version='T')
                barrier.wait()
                start=time.perf_counter()
                conn.request('POST','/api/visits',json.dumps(f).encode(),headers)
                res=conn.getresponse();res.read()
                return elapsed,(time.perf_counter()-start)*1000,res.status
            finally:
                conn.close()
        try:
            with concurrent.futures.ThreadPoolExecutor(n) as pool:
                samples=list(pool.map(visitor,range(n)))
            landing,latency,status=zip(*samples)
            saved=db.execute('SELECT count(*) FROM reservations').fetchone()[0]
            assert saved==n and set(status)=={201}
            return dict(concurrent=n,saved=saved,success=count_ok(status),landingP95ms=pct(landing,.95),submitP50ms=pct(latency,.5),submitP95ms=pct(latency,.95),submitMaxMs=round(max(latency),2))
        finally:
            server.trigger.pull_trigger(server.close)
            thread.join(timeout=5)
            server.task_dispatcher.shutdown()
            db.close()
def count_ok(codes):
    return sum(s==201 for s in codes)
if __name__=='__main__':
    rows=[batch(n) for n in (10,50,100)]
    dest=Path(__file__).resolve().parents[1]/'核验/Phase14'
    dest.mkdir(exist_ok=True)
    (dest/'本机并发.json').write_text(json.dumps(rows,indent=2))
    print(rows)
