"""Serve the portable museum on loopback; PORT=0 lets the OS choose a free port."""
import os,webbrowser
from pathlib import Path
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
root=Path(__file__).resolve().parents[1]/'实时'
with ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(root))) as server:
    url=f'http://127.0.0.1:{server.server_port}/'
    print('校园导览 '+url,flush=True)
    webbrowser.open(url)
    try:server.serve_forever()
    except KeyboardInterrupt:pass
