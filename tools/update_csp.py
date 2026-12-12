#!/usr/bin/env python3
"""Run after editing the inline <script> in public/index.html: recomputes the CSP hash in index.html and netlify.toml."""
import re, hashlib, base64
p='public/index.html'; s=open(p,encoding='utf-8').read()
a=s.index('<script>\n')+len('<script>'); b=s.index('</script>',a)
h='sha256-'+base64.b64encode(hashlib.sha256(s[a:b].encode('utf-8')).digest()).decode()
for f in (p,'netlify.toml'):
    t=open(f,encoding='utf-8').read(); t2=re.sub(r"'sha256-[^']+'","'"+h+"'",t); open(f,'w',encoding='utf-8').write(t2)
print('CSP hash updated:',h)
