import { arv } from '../engine/no';
import { T, EX, money, exemple, amt, N4 } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
const kr = money('no');
export default (l: string): MiniSpec => ({
  title: T(l, 'Hvem arver hva?', 'Who inherits what?'),
  cta: '', exemple: () => exemple(l),
  inputs: [
    amt('no', 'formue', T(l, 'Avdødes nettoformue etter delingen med ektefellen', 'The deceased’s net estate after the division with the spouse'), EX.no.estate, { remember: 'nec-no-formue' }),
    { id: 'par', label: T(l, 'Avdøde etterlater', 'The deceased leaves'), def: 1, options: [{ value: '1', label: T(l, 'Ektefelle', 'A spouse') }, { value: '2', label: T(l, 'Samboer med felles barn', 'A cohabitant with a joint child') }, { value: '3', label: T(l, 'Ingen av delene', 'Neither') }] },
    { id: 'barn', label: T(l, 'Antall barn', 'Number of children'), def: EX.no.children, options: N4(l) },
    { id: 'for', label: T(l, 'Lever foreldre, søsken eller deres barn?', 'Are parents, siblings or their children alive?'), def: 1, options: [{ value: '1', label: T(l, 'Ja', 'Yes') }, { value: '0', label: T(l, 'Nei', 'No') }], showIf: (v) => v.barn === 0 && v.par === 1 },
  ],
  run: (v) => {
    const r = arv({ formue: v.formue, ektefelle: v.par === 1, samboerFellesBarn: v.par === 2, barn: v.barn, foreldre: v.for === 1, jour: BUILD_TODAY });
    const rows: Array<[string, string]> = [];
    if (v.barn) rows.push([T(l, 'Hvert barn', 'Each child'), kr(r.perBarn, l)]);
    else if (r.slekt) rows.push([T(l, 'Foreldre eller deres etterkommere', 'Parents or their descendants'), kr(r.slekt, l)]);
    rows.push([T(l, 'Grunnbeløpet (G) i dag', 'Basic amount (G) today'), kr(r.g, l)]);
    return {
      head: [v.par === 3 ? (v.barn ? T(l, 'Hvert barn arver', 'Each child inherits') : T(l, 'Til slekten', 'To the relatives')) : v.par === 1 ? T(l, 'Ektefellen arver', 'The spouse inherits') : T(l, 'Samboeren arver', 'The cohabitant inherits'), kr(v.par === 3 ? (v.barn ? r.perBarn : r.slekt) : r.partner, l)],
      rows: v.par === 3 && v.barn ? rows.slice(1) : rows,
      note: v.par === 1 ? T(l, 'Minstearven går foran barnas arv. Ektefellen kan i stedet velge uskifte og overta felleseiet udelt.', 'The minimum ranks before the children’s inheritance. The spouse may instead choose an undivided estate and take over the community property whole.') : v.par === 2 ? T(l, 'En samboer uten felles barn arver ikke uten testament.', 'A cohabitant without a joint child does not inherit without a will.') : undefined,
      sources: T(l, 'Arveloven §§ 4, 5, 8, 9 og 12.', 'Inheritance Act ss. 4, 5, 8, 9 and 12.'),
    };
  },
});
