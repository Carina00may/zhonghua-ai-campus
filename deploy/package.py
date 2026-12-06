"""Build a release with a strict public/runtime allowlist. No workspace archive uploads."""
import hashlib
import io
from pathlib import Path
import tarfile
import json
import sys
from tempfile import TemporaryDirectory
root=Path(__file__).resolve().parents[1]
dest=root/'交付'/'campus-phase14.tar.gz'
public=root/'实时'
types={'.html','.css','.js','.json','.svg','.png','.jpg','.m4a','.glb','.bin','.txt'}
approved=set((root/'deploy/public-files.txt').read_text(encoding='utf-8').splitlines())
files=[]
for src in sorted(public.rglob('*')):
    rel=src.relative_to(public)
    if src.is_dir() or src.name.startswith('.'):
        continue
    if str(rel) not in approved or src.is_symlink() or src.suffix not in types or len(rel.parts)>1 and rel.parts[0] not in ('gallery','voice','covers'):
        raise SystemExit('请审核新增公开资源 '+str(rel))
    files.append((src,Path('public')/rel))
if approved!={str(rel.relative_to('public')) for _,rel in files}:
    raise SystemExit('已批准的公开文件有所缺失')
for name in ('LICENSE','deploy/public-files.txt','server/app.py','server/store.py','server/run.py','server/sync.py','server/otp.py','server/requirements.txt','server/templates/login.html','server/templates/admin.html','.env.example','deploy/Caddyfile','deploy/campus.service','deploy/campus-sync.service','deploy/campus-maintain.service','deploy/campus-maintain.timer','deploy/maintenance.py','deploy/activate.sh'):
    files.append((root/name,Path(name)))
dest.parent.mkdir(exist_ok=True)
lines=[]
with tarfile.open(dest,'w:gz',compresslevel=5) as bundle:
    for src,rel in files:
        item=bundle.gettarinfo(str(src),arcname=str(rel))
        item.uid=item.gid=0;item.uname=item.gname='';item.mode=0o755 if rel.suffix=='.sh' else 0o644
        data=src.read_bytes();lines.append(hashlib.sha256(data).hexdigest()+'  '+str(rel))
        bundle.addfile(item,io.BytesIO(data))
    content=('\n'.join(lines)+'\n').encode()
    item=tarfile.TarInfo('MANIFEST.sha256');item.size=len(content)
    bundle.addfile(item,io.BytesIO(content))
print(dest, dest.stat().st_size)
