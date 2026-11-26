# Lecture naïve d'une page du build : texte visible dans l'ordre, balises utiles marquées. Usage : python3 lire.py dist/en/index.html [max]
import sys, re, html
t = open(sys.argv[1], encoding='utf-8').read()
t = re.sub(r'<(script|style|svg|template)\b.*?</\1>', '', t, flags=re.S)
t = re.sub(r'<head\b.*?</head>', lambda m: '\n'.join(re.findall(r'<title>.*?</title>|<meta name="description"[^>]*>', m.group(0), re.S)), t, flags=re.S)
for tag, mark in [('h1', '\n# '), ('h2', '\n## '), ('h3', '\n### '), ('label', '\n[champ] '), ('legend', '\n[boutons] '), ('button', ' [bouton] '), ('option', ' (o) '), ('summary', '\n[repli] '), ('li', '\n- '), ('p', '\n'), ('tr', '\n| '), ('td', ' | '), ('th', ' | '), ('nav', '\n[nav] '), ('footer', '\n[pied] '), ('select', '\n[liste] ')]:
    t = re.sub(rf'<{tag}\b[^>]*>', mark, t)
t = re.sub(r'<input\b[^>]*?id="([^"]*)"[^>]*?value="([^"]*)"[^>]*>', r' [saisie #\1 = \2] ', t)
t = re.sub(r'<a\b[^>]*href="([^"]*)"[^>]*>', r' <\1> ', t)
t = html.unescape(re.sub(r'<[^>]+>', '', t))
t = re.sub(r'[ \t]+', ' ', t); t = re.sub(r'\n\s*\n+', '\n', t)
print(t[: int(sys.argv[2]) if len(sys.argv) > 2 else 100000])
