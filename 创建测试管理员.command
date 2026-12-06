#!/bin/zsh
set -eu
cd "${0:A:h}"
exec python3 脚本/serve.py --admin
