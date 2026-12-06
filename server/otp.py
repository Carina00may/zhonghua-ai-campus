"""RFC 6238, six digits / 30 seconds. Store only in the private service database."""
import base64
import hashlib
import hmac
import secrets
import struct
import time

def new_secret():
    return base64.b32encode(secrets.token_bytes(20)).decode().rstrip('=')

def code(secret,counter):
    raw=hmac.new(base64.b32decode(secret),struct.pack('>Q',counter),hashlib.sha1).digest()
    offset=raw[-1]&15
    value=struct.unpack('>I',raw[offset:offset+4])[0]&0x7fffffff
    return '%06d'%(value%1000000)

def verify(secret,submitted,last,clock=None):
    if not isinstance(submitted,str) or not submitted.isascii() or not submitted.isdigit() or len(submitted)!=6:
        return None
    current=int(time.time() if clock is None else clock)//30
    return next((i for i in (current,current-1,current+1) if i>last and hmac.compare_digest(code(secret,i),submitted)),None)
