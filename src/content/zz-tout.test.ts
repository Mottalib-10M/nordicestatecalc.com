// Outil de rédaction (temporaire, supprimé avant le commit) : toutes les longueurs hors bornes d'un coup.
import { it } from 'vitest';
import { PAGES, texte } from '../lib/guides';
import { helpers } from '../lib/helpers';
import { PAYS } from '../lib/pays';
const strip = (h: string) => h.replace(/<!--mini:[A-Za-z0-9_-]+-->/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ');
const mots = (s: string) => strip(s).split(/\s+/).filter((w) => /\p{L}|\d/u.test(w)).length;
it('tout', () => {
  const out: string[] = [];
  for (const p of PAGES) for (const lang of [PAYS[p.pays].lang, 'en'] as const) {
    const x = texte(p, lang as never)!; const H = helpers(lang as never, p.pays);
    const intro = typeof x.intro === 'function' ? x.intro(H) : x.intro; const faqs = x.faqs(H);
    const total = mots(intro) + mots(x.resume(H)) + mots(x.body(H)) + faqs.reduce((s, f) => s + mots(f.q) + mots(f.a), 0);
    const k = `${p.id} ${lang}`;
    if (x.title.length < 50 || x.title.length > 60) out.push(`${k} title ${x.title.length}`);
    if (x.description.length < 150 || x.description.length > 160) out.push(`${k} desc ${x.description.length}`);
    if (mots(x.resume(H)) < 120) out.push(`${k} resume ${mots(x.resume(H))}`);
    faqs.forEach((f, i) => { const n = mots(f.a); if (n < 40 || n > 90) out.push(`${k} faq${i + 1} ${n}`); });
    if (total < 560) out.push(`${k} total ${total}`);
  }
  console.log('LONGUEURS\n' + out.join('\n'));
});
