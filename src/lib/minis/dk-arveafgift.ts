import { boafgift } from '../engine/dk';
import P from '../../data/pays-dk.json';
import { T, EX, money, pct, exemple, amt, N4, valable, lien } from './_kit';
import { BUILD_TODAY } from '../today';
import type { MiniSpec } from '../mini-types';
const kr = money('dk');
// Années proposées : celles dont le bundfradrag est publié (une ligne datée par année) ; d'avance, l'année en cours.
const AAR = P.boafgift.bundfradrag.map((x) => Number(x.from.slice(0, 4)));
const NU = Math.min(Math.max(Number(BUILD_TODAY.slice(0, 4)), AAR[0]), AAR[AAR.length - 1]);
export default (l: string): MiniSpec => ({
  title: T(l, 'Boafgift: hvad skal børnene betale?', 'Estate duty: what do the children pay?'),
  cta: '', exemple: () => exemple(l, T(l, ', børnene arver halvdelen', ', the children inherit half')),
  // Boafgiftsloven (lta-2023-11.txt) : afgiften beregnes af arvebeholdningen i boopgørelsen ; dødsboskifteloven (lta-2021-1807.txt) : boopgørelsen senest 15 måneder efter dødsdagen.
  ensuite: { texte: T(l, 'Boafgiften beregnes af arvebeholdningen i boopgørelsen. Ved privat skifte sendes boopgørelsen til skifteretten senest 15 måneder efter dødsdagen.', 'The duty is worked out on the net estate in the estate account. In a private administration the account goes to the probate court within 15 months of the death.'), lien: [T(l, 'Se skifteformerne →', 'See the forms of administration →'), lien(l, 'dk', 'doedsbo', 'estate-administration')] },
  inputs: [
    amt('dk', 'arv', T(l, 'Arv til børn og andre nære (ikke ægtefællen)', 'Inheritance to children and other close relatives (not the spouse)'), EX.dk.estate / 2, { remember: 'nec-dk-arv' }),
    { id: 'boern', label: T(l, 'Antal arvinger, der deler', 'Number of heirs sharing'), def: EX.dk.children, options: N4(l).slice(1) },
    { id: 'aar', label: T(l, 'Dødsår', 'Year of death'), def: NU, options: AAR.map((a) => ({ value: String(a), label: String(a) })) },
  ],
  run: (v) => {
    const jour = `${v.aar}-06-01`;
    const r = boafgift(v.arv, jour);
    const n = Math.max(1, v.boern);
    return {
      head: [T(l, 'Boafgift i alt', 'Estate duty in total'), kr(r.afgift, l)],
      rows: [[T(l, `Bundfradrag for hele boet i ${v.aar}`, `Allowance for the whole estate in ${v.aar}`), kr(r.bund, l)], [T(l, 'Afgiftspligtigt beløb', 'Taxable amount'), kr(r.grundlag, l)], [T(l, 'Hver arving får efter afgift', 'Each heir receives after duty'), kr((v.arv - r.afgift) / n, l)]],
      note: `${T(l, 'Bundfradraget: ', 'The allowance: ')}${valable(l, P.boafgift.bundfradrag, jour)} ${T(l, `Ægtefællens arv er afgiftsfri. Arv til andre end de nære belægges desuden med en tillægsboafgift på ${pct(P.boafgift.tillaeg, l, 0)}, som ikke er regnet med her.`, `A spouse’s inheritance is free of duty. Inheritance going to people outside the close circle also bears an additional duty of ${pct(P.boafgift.tillaeg, l, 0)}, not included here.`)}`,
      sources: T(l, 'Boafgiftsloven §§ 1, 3, 6 og 7; Skatteministeriet, satser og beløbsgrænser i boafgiftsloven.', 'Estate Duty Act ss. 1, 3, 6 and 7; Ministry of Taxation, rates and thresholds in the Estate Duty Act.'),
    };
  },
});
