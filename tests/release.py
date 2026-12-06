"""Read-only checks against the packaged production-mode instance on loopback."""
import argparse,hashlib,json,tarfile
from pathlib import Path
from urllib.request import Request,build_opener,ProxyHandler
from urllib.error import HTTPError
p=argparse.ArgumentParser()
p.add_argument('--port',type=int,default=59416)
p.add_argument('--host',default='campus.invalid')
args=p.parse_args()
root=Path(__file__).resolve().parents[1]
out=root/'交付/campus-phase14.tar.gz'
with tarfile.open(out) as arc:
    allowed={str(Path('public')/n) for n in (root/'deploy/public-files.txt').read_text().splitlines()}
    assert {n for n in arc.getnames() if n.startswith('public/')}==allowed
    rows=arc.extractfile('MANIFEST.sha256').read().decode().splitlines()
    for line in rows:
        sha,name=line.split('  ',1)
        assert hashlib.sha256(arc.extractfile(name).read()).hexdigest()==sha
    assert not any(n.endswith(('.sqlite3','.blend','.mov','.MOV','.env')) for n in arc.getnames())
checks={}
opener=build_opener(ProxyHandler({}))
for url in ('/health','/','/api/config','/admin','/.env'):
    try:
        with opener.open(Request('http://127.0.0.1:'+str(args.port)+url,headers={'Host':args.host})) as res:
            checks[url]=res.status
            if url=='/api/config':
                cfg=json.load(res)
                assert cfg['mode']=='production' and not cfg['enabled'] and not cfg['questionnaire']
    except HTTPError as e:
        checks[url]=e.code
assert checks=={'/health':200,'/':403,'/api/config':200,'/admin':200,'/.env':403}
report=dict(sha256=hashlib.sha256(out.read_bytes()).hexdigest(),bytes=out.stat().st_size,checkedFiles=len(rows),publicFiles=len(allowed),productionModeApprovalOff=checks)
(root/'核验/Phase14/发布包.json').write_text(json.dumps(report,indent=2))
print(report)
