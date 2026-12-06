#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
(cd 脚本 && npm ci --no-audit --no-fund && npm run build)
python3 deploy/package.py
