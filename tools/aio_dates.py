#!/usr/bin/env python3
"""AIO用の更新日をそろえる（2026-12-10）。
- sitemap.xml の lastmod を、各ページの実際の更新日にする
- ページ内の WebPage（#webpage）の dateModified も同じ日付にする
日付の決め方: いまコミットに載せる（git add 済みの）ファイル=今日／それ以外=最後にコミットした日。
使い方: 変更したページを git add したあとで  python3 tools/aio_dates.py  → sitemap.xml とページを git add し直してコミット
"""
import re, subprocess, datetime, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
today = datetime.date.today().isoformat()
staged = set(subprocess.run(['git', 'diff', '--cached', '--name-only'], capture_output=True, text=True).stdout.split())

def path_of(url):
    p = re.sub(r'^https://noktoa\.com/', '', url)
    return p + 'index.html' if (p == '' or p.endswith('/')) else p

def date_of(f):
    if f in staged:
        return today
    d = subprocess.run(['git', 'log', '-1', '--format=%cs', '--', f], capture_output=True, text=True).stdout.strip()
    return d or None

sm = open('sitemap.xml', encoding='utf-8').read()
changed = []
def fix(m):
    url, old = m.group(1), m.group(2)
    f = path_of(url)
    d = date_of(f) if os.path.exists(f) else None
    if not d:
        return m.group(0)
    if d != old:
        changed.append((url, old, d))
    if os.path.exists(f):
        s = open(f, encoding='utf-8').read()
        s2 = re.sub(r'("@id": *"[^"]*#webpage"[^}]*?"dateModified": *")\d{4}-\d{2}-\d{2}', lambda k: k.group(1) + d, s)
        if s2 != s:
            open(f, 'w', encoding='utf-8').write(s2)
    return m.group(0).replace(f'<lastmod>{old}</lastmod>', f'<lastmod>{d}</lastmod>')
sm = re.sub(r'<loc>([^<]+)</loc>\s*<lastmod>([^<]+)</lastmod>', fix, sm)
open('sitemap.xml', 'w', encoding='utf-8').write(sm)
for c in changed:
    print(f'{c[0]}  {c[1]} -> {c[2]}')
print(f'{len(changed)} 件の lastmod を更新')
