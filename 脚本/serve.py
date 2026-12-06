"""Local campus launcher. The default review does not collect visitor details."""
import argparse
import importlib.util
import json
import os
from pathlib import Path
import subprocess
import sys
import threading
import time
from urllib.request import build_opener,ProxyHandler
import venv
import webbrowser

root=Path(__file__).resolve().parents[1]
parser=argparse.ArgumentParser()
parser.add_argument('--demo',action='store_true')
parser.add_argument('--admin',action='store_true',help='签发本机测试管理员，仅用于虚构预约演练')
args=parser.parse_args()
if args.admin:args.demo=True
mode='test' if args.demo else 'review'
port=59524 if args.demo else 59523
origin='http://127.0.0.1:'+str(port)
target=origin+('/visit.html#apply' if args.demo else '/')
loopback=build_opener(ProxyHandler({}))
def matches():
    try:
        with loopback.open(origin+'/health',timeout=1) as r:
            if json.load(r).get('release')!=14:return False
        with loopback.open(origin+'/api/config',timeout=1) as r:
            return json.load(r).get('mode')==mode
    except (ValueError,OSError):
        return False
if not args.admin and matches():
    webbrowser.open(target)
    sys.exit(0)
private=Path.home()/'.campus-phase14'
private.mkdir(mode=0o700,exist_ok=True)
home=private/'runtime'
exe=home/('Scripts/python.exe' if os.name=='nt' else 'bin/python')
req=(root/'server/requirements.txt').read_bytes()
marker=home/'campus-requirements.txt'
if not exe.is_file():venv.create(home,with_pip=True)
if not marker.exists() or marker.read_bytes()!=req:
    print('正在准备本机预览服务。首次启动需要下载 Python 依赖。',flush=True)
    subprocess.run([str(exe),'-m','pip','install','--disable-pip-version-check','-r',str(root/'server/requirements.txt')],check=True)
    marker.write_bytes(req)
settings={**os.environ,'CAMPUS_ENV':mode,'DATABASE_PATH':str(private/mode/'visits.sqlite3'),'PUBLIC_ORIGIN':origin,'PUBLIC_DIR':str(root/'实时')}
run=[str(exe),str(root/'server/run.py')]
if args.demo:
    subprocess.run(run+['init-test'],env=settings,check=True)
if args.admin:
    subprocess.run(run+['user','--role','admin'],env=settings,check=True)
    target=origin+'/admin'
    if matches():
        webbrowser.open(target)
        sys.exit(0)
def open_ready():
    for _ in range(60):
        if matches():
            webbrowser.open(target)
            return
        time.sleep(.3)
threading.Thread(target=open_ready,daemon=True).start()
sys.exit(subprocess.call(run+['serve','--port',str(port)],env=settings))
