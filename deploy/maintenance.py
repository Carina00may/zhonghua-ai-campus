"""Run via the scheduled unit under the service account on an encrypted data volume."""
import os
import subprocess
import sys
import time
from datetime import datetime,timedelta,timezone
from pathlib import Path
os.umask(0o077)
db=Path(os.environ['DATABASE_PATH'])
folder=db.parent/'backups'
folder.mkdir(mode=0o700,exist_ok=True)
days=int(os.environ['BACKUP_RETENTION_DAYS'])
if not 1<=days<=365:
    raise SystemExit('请指定校方批准的备份保存天数')
call=[sys.executable,'server/run.py']
subprocess.run(call+['maintain'],check=True)
for f in folder.glob('daily-*.sqlite3'):
    if f.stat().st_mtime<time.time()-days*86400:
        f.unlink()
day=datetime.now(timezone(timedelta(hours=8))).date()
backup=folder/('daily-'+str(day)+'.sqlite3')
if not backup.exists():
    temporary=folder/('.'+backup.name+'.'+str(os.getpid()))
    try:
        subprocess.run(call+['backup','--file',str(temporary)],check=True)
        os.replace(temporary,backup)
    finally:
        temporary.unlink(missing_ok=True)
