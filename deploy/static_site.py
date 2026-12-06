"""Export the frontend for a Pages project path or an approved static host."""
import argparse
import json
import shutil
from pathlib import Path
from urllib.parse import urlsplit

root = Path(__file__).resolve().parents[1]
cli = argparse.ArgumentParser()
cli.add_argument('destination', type=Path, help='新的静态发布目录')
cli.add_argument('--visit-url', help='经校方审核的独立 HTTPS 参访表单地址')
args = cli.parse_args()
if args.visit_url:
    url = urlsplit(args.visit_url)
    if url.scheme != 'https' or not url.hostname or url.username or url.password or url.query:
        cli.error('参访入口须为不含凭据和查询参数的 HTTPS 地址')
source = (root/'实时').resolve()
destination = args.destination.resolve()
if destination.is_relative_to(source) or destination.exists():
    cli.error('请指定静态源目录外的新目录')
files = []
for name in (root/'deploy/public-files.txt').read_text(encoding='utf-8').splitlines():
    path = source/name
    if not path.resolve().is_relative_to(source) or path.is_symlink() or not path.is_file():
        cli.error('公开清单无效')
    if name not in ('desk.js', 'desk.css'):
        files.append(path)
destination.mkdir(parents=True)
for path in files:
    target = destination/path.relative_to(source)
    target.parent.mkdir(exist_ok=True)
    shutil.copyfile(path,target)
config = destination/'visit-registration.json'
registration = json.loads(config.read_text(encoding='utf-8'))
registration['staticDemo'] = True
if args.visit_url:
    registration['visitUrl'] = args.visit_url
config.write_text(json.dumps(registration,ensure_ascii=False),encoding='utf-8')
shutil.copyfile(root/'LICENSE',destination/'LICENSE')
(destination/'.nojekyll').touch()
print(destination)
