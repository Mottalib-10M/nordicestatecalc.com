// Chaque mini-outil rend un résultat sans NaN ni « undefined » avec ses valeurs d'exemple, dans sa langue et en anglais,
// y compris les outils d'accueil (qui ne passent pas par content.test.ts) pour chacune de leurs options.
import { describe, it, expect } from 'vitest';
import { MINIS } from './mini-specs';
import { PAYS, type Pays } from './pays';
describe('mini-outils', () => {
  for (const [nom, f] of Object.entries(MINIS)) {
    const pays = nom.split('-')[0] as Pays;
    for (const l of [...(PAYS[pays] ? [PAYS[pays].lang] : []), 'en']) it(`${nom} ${l}`, () => {
      const s = f(l);
      const base = Object.fromEntries(s.inputs.map((i) => [i.id, i.def]));
      const premier = s.inputs[0];
      const variantes = premier.choisir ? (premier.options ?? []).map((o) => ({ ...base, [premier.id]: Number(o.value) })) : [base];
      for (const v of variantes) {
        const out = s.run(v, {});
        expect(JSON.stringify(out)).not.toMatch(/NaN|undefined|Infinity/);
        expect(out.head[1]).not.toBe('');
      }
    });
  }
});
