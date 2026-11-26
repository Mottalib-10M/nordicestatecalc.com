import sys,re,html
# usage: python3 -I _h2t.py page.html ... -> page.txt (texte brut)
for p in sys.argv[1:]:
    s=open(p,encoding='utf-8',errors='replace').read()
    s=re.sub(r'(?is)<(script|style|noscript|svg)[^>]*>.*?</\1>',' ',s)
    s=re.sub(r'(?i)<(br|/p|/div|/h\d|/li|/tr|/section|/article)[^>]*>','\n',s)
    s=re.sub(r'<[^>]+>',' ',s); s=html.unescape(s)
    s=re.sub(r'[ \t\xa0]+',' ',s); s=re.sub(r'\n\s*\n+','\n',s)
    open(p[:-5]+'.txt','w',encoding='utf-8').write(s)
