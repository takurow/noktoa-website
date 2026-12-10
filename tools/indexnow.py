#!/usr/bin/env python3
"""IndexNow で Bing などに「ページを更新した」と知らせる（2026-12-10）。
鍵ファイル /9ab2cec922b2bbcf62b3ac7fc204cca0.txt が本番に出ていることが前提（公開してから実行する）。
使い方: python3 tools/indexnow.py            → sitemap.xml で lastmod が今日のページを通知
        python3 tools/indexnow.py --all      → sitemap.xml の全ページを通知
"""
import json, re, sys, datetime, urllib.request, os, ssl
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KEY = '9ab2cec922b2bbcf62b3ac7fc204cca0'
sm = open(os.path.join(ROOT, 'sitemap.xml'), encoding='utf-8').read()
pairs = re.findall(r'<loc>([^<]+)</loc>\s*<lastmod>([^<]+)</lastmod>', sm)
today = datetime.date.today().isoformat()
urls = [u for u, d in pairs if '--all' in sys.argv or d == today]
if not urls:
    sys.exit('通知するページがありません')
body = json.dumps({'host': 'noktoa.com', 'key': KEY, 'keyLocation': f'https://noktoa.com/{KEY}.txt', 'urlList': urls}).encode()
req = urllib.request.Request('https://api.indexnow.org/indexnow', data=body, headers={'Content-Type': 'application/json; charset=utf-8'})
try:
    try:
        import certifi; ctx = ssl.create_default_context(cafile=certifi.where())
    except ImportError:
        ctx = ssl.create_default_context(cafile='/etc/ssl/cert.pem')  # python.org 版は証明書を持たないため
    r = urllib.request.urlopen(req, timeout=30, context=ctx)
    print(r.status, f'{len(urls)} ページを通知しました')
except urllib.error.HTTPError as e:
    print(e.code, e.read()[:300])
