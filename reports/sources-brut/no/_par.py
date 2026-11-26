import sys,re
# usage: python3 -I _par.py fichier.txt 42 50 ... -> texte des paragraphes
t=open(sys.argv[1],encoding='utf-8').read().split('\n')
want=set(sys.argv[2:])
out={};cur=None
for line in t:
    m=re.match(r'^ ?§ (\d+(?:-\d+)?(?: ?[a-z])?)\. ',line)
    if m: cur=m.group(1)
    if cur in want and 'Del paragraf' not in line:
        out.setdefault(cur,[])
        if line not in out[cur]: out[cur].append(line)
for k in sys.argv[2:]:
    print('\n'.join(out.get(k,['?? '+k])));print('--')
