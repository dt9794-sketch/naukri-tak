#!/usr/bin/env python3
"""हर सुबह-शाम के अपडेट का मिलान (उपयोगकर्ता का नियम, 27-12-2026)।
हर भर्ती के लिंक खोलकर देखता है कि हमारी अंतिम तिथि और पद उस पेज या PDF में मिलते हैं या नहीं।
चलाएँ: python3 src/milan.py <काम का खाली फ़ोल्डर>    (फ़ोल्डर repo के बाहर रखें)
यह कुछ बदलता नहीं। जो "जाँचें" में आए उसे आधिकारिक विज्ञापन या दो स्रोतों से खुद मिलाएँ।"""
import json, re, subprocess, hashlib, os, html, sys
from concurrent.futures import ThreadPoolExecutor
here = os.path.dirname(os.path.abspath(__file__)); W = sys.argv[1]; os.makedirs(W, exist_ok=True)
J = json.loads(subprocess.run(['node', '-e', 'global.window={};require(process.argv[1]);console.log(JSON.stringify(window.JOBS))', here + '/jobs.js'], capture_output=True, check=True).stdout)
KEYS = ('pdf', 'url', 'apply', 'src')

def get(u):
    f = os.path.join(W, hashlib.md5(u.encode()).hexdigest()[:12])
    r = subprocess.run(['curl', '-sL', '--compressed', '-m', '18', '--max-filesize', '25000000', '-A', 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131 Safari/537.36', '-o', f, '-w', '%{http_code}', u], capture_output=True)
    code = r.stdout.decode()
    if r.returncode or code != '200' or not os.path.exists(f): return None, f'{r.returncode}/{code}'
    b = open(f, 'rb').read()
    if b[:4] == b'%PDF':
        try: return subprocess.run(['pdftotext', '-layout', f, '-'], capture_output=True, timeout=40).stdout.decode('utf8', 'ignore'), ''
        except Exception: return '', ''
    t = re.sub(r'(?is)<(script|style).*?</\1>', ' ', b.decode('utf8', 'ignore'))
    return html.unescape(re.sub(r'<[^>]+>', ' ', t)), ''

M = 'january february march april may june july august september october november december'.split()
HM = 'जनवरी फरवरी मार्च अप्रैल मई जून जुलाई अगस्त सितंबर अक्टूबर नवंबर दिसंबर'.split()
DG = str.maketrans('०१२३४५६७८९', '0123456789')
def has(t, d):
    y, m, x = map(int, d.split('-')); t = re.sub(r'\s+', ' ', t.translate(DG).lower().replace('फ़', 'फ').replace('दिसम्बर', 'दिसंबर')); mm = M[m-1]
    r = [rf'\b0?{x}\s*[./-]\s*0?{m}\s*[./-]\s*(?:{y}|{y%100})\b', rf'\b0?{x}\s*(?:st|nd|rd|th)?\s*(?:of)?[\s,.-]*(?:{mm}|{mm[:3]})', rf'(?:{mm}|{mm[:3]})[a-z]*\.?\s*0?{x}\b', rf'\b0?{x}\s*{HM[m-1]}', rf'{y}-{m:02d}-{x:02d}']
    return any(re.search(p, t) for p in r)
def num(t, n): return bool(re.search(rf'(?<!\d){n}(?!\d)|(?<!\d){n:,}(?!\d)', t.translate(DG)))

us = sorted({j[k] for j in J for k in KEYS if str(j.get(k) or '').startswith('http')})
with ThreadPoolExecutor(16) as ex: T = dict(zip(us, ex.map(get, us)))
ok, bad = 0, []
for j in J:
    last = post = False; seen = []
    for k in KEYS:
        u = j.get(k)
        if u not in T: continue
        t, e = T[u]
        if t is None: seen.append(f'{k}:नहीं खुला {e}'); continue
        if len(t.strip()) < 200: seen.append(f'{k}:तस्वीर/खाली'); continue
        l = bool(j.get('last')) and has(t, j['last']); p = bool(j.get('posts')) and num(t, j['posts']); last |= l; post |= p
        seen.append(f"{k}:{'तारीख✓' if l else 'तारीख✗'} {'पद✓' if p else 'पद✗'}")
    if (last or not j.get('last')) and (post or not j.get('posts')): ok += 1
    else: bad.append((j['id'], j.get('last'), j.get('posts'), ' | '.join(seen)))
print(f'मिल गई: {ok} / {len(J)}\n\nजाँचें ({len(bad)}):')
for b in bad: print(*b)
print('\nनहीं खुले:')
for u in us:
    if T[u][0] is None: print(T[u][1], u)
