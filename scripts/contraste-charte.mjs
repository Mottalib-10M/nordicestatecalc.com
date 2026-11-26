// Contraste AA (WCAG 2.1) des couples texte / fond de la charte §10.5, par calcul (pas de navigateur).
// Usage : node scripts/contraste-charte.mjs   → sort en erreur si un couple de texte courant est sous 4,5:1.
const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const R = '#BA0C2F', N = '#00205B', D = '#0A1633', T = '#EEF2F9', T2 = '#E3EAF5', W = '#FFFFFF';
const couples = [
  ['Texte blanc sur en-tête et bandeau rouges', W, R], ['Texte blanc sur bouton marine', W, N], ['Texte blanc sur bouton au survol / lien d’évitement', W, D],
  ['Titres, liens et chiffres marine sur blanc', N, W], ['Marine sur fond teinté (résultat, repli ouvert)', N, T], ['Marine sur section alternée', N, T2],
  ['Menu déroulant : texte sombre sur blanc', D, W], ['Menu déroulant au survol', D, T], ['Pied : texte clair sur sombre', '#E8EAF0', D], ['Pied : titres blancs', W, D],
  ['Texte courant (navy-800) sur section alternée', '#1e293b', T2], ['Texte secondaire #475569 sur blanc', '#475569', W], ['Texte secondaire #475569 sur section alternée', '#475569', T2], ['Texte secondaire #475569 sur fond du résultat (navy-50)', '#475569', '#f8fafc'],
  ['Libellés #1F2937 sur navy-50', '#1F2937', '#f8fafc'], ['Liens accent-700 sur blanc', '#001a4b', W], ['Liens accent-700 sur accent-50', '#001a4b', '#eef2f9'], ['Accent du nom du site (blanc) sur rouge', W, R],
  ['Badge OG rouge sur #f8fafc', R, '#f8fafc'],
];
let ko = 0;
for (const [nom, fg, bg] of couples) { const r = ratio(fg, bg); if (r < 4.5) ko++; console.log(`${r < 4.5 ? '!!' : 'ok'} ${r.toFixed(2)}:1  ${nom} (${fg} sur ${bg})`); }
// Éléments non textuels (filets, pastilles, bord de carte) : 3:1 contre le fond voisin.
for (const [nom, a, b] of [['Pastille rouge des H2 sur blanc', R, W], ['Filet marine sous l’en-tête rouge', N, R], ['Bord haut marine de la carte sur rouge', N, R], ['Filet rouge du pied sur sombre', R, D]]) console.log(`${ratio(a, b) < 3 ? '..' : 'ok'} ${ratio(a, b).toFixed(2)}:1  (décor, sans seuil de texte) ${nom}`);
process.exit(ko ? 1 : 0);
