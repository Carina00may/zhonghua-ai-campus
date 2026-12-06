#!/bin/sh
# Run on the approved Linux host. The release must be installed in its own directory.
set -eu
: "${CAMPUS_DOMAIN:?请先指定校方域名}"
release=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd -P)
case "$release" in /opt/campus/releases/*) ;; *) echo "请在 /opt/campus/releases 下的独立版本目录运行"; exit 1;; esac
test -r /etc/campus/service.env
test -s "$release/MANIFEST.sha256"
cd "$release"
sha256sum -c --quiet MANIFEST.sha256
python3 -m venv venv
venv/bin/pip install --disable-pip-version-check -q -r server/requirements.txt
previous=$(readlink /opt/campus/current || true)
ln -s "$release" "/opt/campus/current.$$"
mv -Tf "/opt/campus/current.$$" /opt/campus/current
systemctl daemon-reload
healthy=false
if systemctl restart campus.service; then
    for n in 1 2 3 4 5 6 7 8 9 10; do
        if curl -fsS -H "Host: ${CAMPUS_DOMAIN:?}" http://127.0.0.1:59413/health >/dev/null; then healthy=true; break; fi
        sleep 1
    done
fi
if [ "$healthy" != true ]; then
    if [ -n "$previous" ]; then
        ln -s "$previous" "/opt/campus/current.rollback.$$"
        mv -Tf "/opt/campus/current.rollback.$$" /opt/campus/current
        systemctl restart campus.service
    fi
    exit 1
fi
if systemctl is-enabled --quiet campus-sync.service; then systemctl restart campus-sync.service; fi
systemctl enable --now campus-maintain.timer
