import { arv, pbb } from '../engine/se';
import P from '../../data/pays-se.json';
import { T, EX, money, unite, exemple, lien, N4, valable } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
const kr = money('se');


export default (l: string): MiniSpec => ({
  title: T(l, 'Vem ärver vad?', 'Who inherits what?'),
  cta: '',
  exemple: () => exemple(l),
  inputs: [
    { id: 'kvar', label: T(l, 'Den dödes del efter bodelning och skulder', 'The deceased’s share after property division and debts'), def: EX.se.estate, unit: unite('se'), max: 1000000000, remember: 'nec-se-kvar' },
    { id: 'gift', label: T(l, 'Var den döde gift?', 'Was the deceased married?'), def: EX.se.spouse, options: [{ value: '1', label: T(l, 'Ja', 'Yes') }, { value: '0', label: T(l, 'Nej (ogift, änka eller änkling)', 'No (unmarried, widow or widower)') }] },
    { id: 'gem', label: T(l, 'Barn med den efterlevande maken', 'Children with the surviving spouse'), def: EX.se.children, options: N4(l), showIf: (v) => v.gift === 1 },
    { id: 'barn', label: T(l, 'Barn', 'Children'), def: EX.se.children, options: N4(l), showIf: (v) => v.gift !== 1 },
    { id: 'sar', label: T(l, 'Barn från ett tidigare förhållande (särkullbarn)', 'Children from another relationship'), def: 0, options: N4(l), showIf: (v) => v.gift === 1 },
    { id: 'egen', label: T(l, 'Makens egen del efter bodelning och enskild egendom', 'The spouse’s own share after division, plus separate property'), def: EX.se.spouseOwn, unit: unite('se'), max: 1000000000, avance: true, showIf: (v) => v.gift === 1 },
  ],
  // domstol.se « Boutredning och arvskifte » (sources-brut/se/dom-boutredning-arvskifte.txt) ; skv-arv.txt : la handling ne va pas à Skatteverket.
  ensuite: { texte: T(l, 'Först görs bouppteckningen och skulderna betalas, sedan arvskiftet: en arvskifteshandling som alla dödsbodelägare skriver under. Den skickas inte till Skatteverket. Är ni inte överens kan en delägare ansöka hos tingsrätten om en skiftesman.', 'First the estate inventory is made and the debts are paid, then the sharing out: a distribution document signed by every party to the estate. It is not sent to the Tax Agency. If you cannot agree, a party can ask the district court to appoint an estate divider (skiftesman).'), lien: [T(l, 'Bouppteckning och sista dag →', 'Estate inventory and deadlines →'), lien(l, 'se', 'bouppteckning', 'estate-inventory')] },
  run: (v) => {
    const gift = v.gift === 1;
    const r = arv({ kvarlatenskap: v.kvar, gift, gemensammaBarn: gift ? v.gem : v.barn, sarkullbarn: gift ? v.sar : 0, egenDel: v.egen, jour: BUILD_TODAY });
    const rows: Array<[string, string]> = [];
    if (gift && v.sar) rows.push([T(l, `Varje särkullbarn får nu`, `Each child from another relationship gets now`), kr(r.sarkullPerBarn, l)]);
    if (gift && v.gem) rows.push([T(l, 'Varje gemensamt barn: efterarv när maken dör, värde i dag', 'Each joint child: deferred inheritance when the spouse dies, today’s value'), kr(r.efterarvPerBarn, l)]);
    if (gift) rows.push([T(l, `Makens garanti (${P.arv.makeMinimumPbb} prisbasbelopp)`, `Spouse’s minimum (${P.arv.makeMinimumPbb} price base amounts)`), kr(r.garanti, l)]);
    const head: [string, string] = gift ? [T(l, 'Maken ärver', 'The spouse inherits'), kr(r.make, l)] : v.barn ? [T(l, 'Varje barn ärver', 'Each child inherits'), kr(r.perBarn, l)] : [T(l, 'Går till föräldrar eller syskon', 'Goes to parents or siblings'), kr(v.kvar, l)];
    return {
      head, rows,
      // skv-arv.txt « Dödsbo med en enda delägare » : bara gemensamma barn → maken ensam delägare (ÄB 18:1 al. 3).
      ensuite: gift && !v.sar ? { texte: T(l, 'Maken är ensam dödsbodelägare om inget testamente ger någon annan en andel: tillgångarna går över till hen när bouppteckningen registreras hos Skatteverket, och ingen arvskifteshandling behövs. Vissa tillgångar, som en fastighet, måste hen själv föra över på sig.', 'The spouse is the only party to the estate unless a will gives someone else a share: the assets pass to them when the estate inventory is registered with the Tax Agency, and no distribution document is needed. Some assets, such as real property, must be transferred into their name.'), lien: [T(l, 'Arv (Skatteverket) →', 'Inheritance (Skatteverket, in Swedish) →'), P.sources.skvArv.url] } : undefined,
      note: gift ? T(l, `Maken ärver med fri förfoganderätt: hen får använda allt men inte testamentera bort de gemensamma barnens efterarv. Garantin räknas i prisbasbeloppet vid dödsfallet, här för ett dödsfall i dag. ${valable(l, P.prisbasbelopp)}`, `The spouse inherits with free right of disposal: they may use everything but cannot leave the joint children’s deferred share to someone else by will. The minimum is counted in the price base amount at the death, here for a death today. ${valable(l, P.prisbasbelopp)}`) : undefined,
      alert: !gift && !v.barn ? T(l, 'Utan barn och make: föräldrarna hälften var, annars syskonen (ÄB 2:2).', 'No children, no spouse: half to each parent, otherwise siblings (Code ch. 2 s. 2).') : undefined,
      sources: T(l, `Ärvdabalken 2 kap. 1–2 §§, 3 kap. 1–2 §§; prisbasbelopp ${kr(pbb(BUILD_TODAY), l)}.`, `Inheritance Code ch. 2 ss. 1–2, ch. 3 ss. 1–2; price base amount ${kr(pbb(BUILD_TODAY), l)}.`),
    };
  },
});
