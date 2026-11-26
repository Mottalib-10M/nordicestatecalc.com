import { skifteform, skifteafgift, doedsboFrister, boudlaegGraense } from '../engine/dk';
import { T, EX, money, exemple, amt, JN, dateIn, isoV, dateLongue } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('dk');
export default (l: string): MiniSpec => ({
  title: T(l, 'Hvilken skifteform, og hvad koster den?', 'Which form of administration, and what does it cost?'),
  cta: '', exemple: () => exemple(l),
  inputs: [
    amt('dk', 'netto', T(l, 'Boets aktiver efter begravelse og pantegæld', 'Estate assets after the funeral and secured debts'), EX.dk.estate, { remember: 'nec-dk-formue' }),
    { id: 'ae', label: T(l, 'Efterlader afdøde en ægtefælle?', 'Does the deceased leave a spouse?'), def: 1, options: JN(l) },
    { id: 'saer', label: T(l, 'Har afdøde børn, som ikke er ægtefællens?', 'Did the deceased have children who are not the spouse’s?'), def: 0, options: JN(l), showIf: (v) => v.ae === 1 },
    amt('dk', 'egen', T(l, 'Ægtefællens egen formue', 'The spouse’s own assets'), EX.dk.spouseOwn, { avance: true, showIf: (v) => v.ae === 1 }),
    ...dateIn(l, T(l, 'Dødsdag (dag i måneden)', 'Date of death (day of the month)')).map((i) => ({ ...i, avance: true })),
  ],
  run: (v) => {
    const jour = isoV(v);
    const f = skifteform({ netto: v.netto, aegtefaelle: v.ae === 1, faellesBoern: v.ae === 1, saerBoern: v.saer === 1, egen: v.egen, jour });
    const fr = doedsboFrister(jour);
    const navn = { boudlaeg: T(l, 'Boudlæg uden skifte', 'Release without administration'), aegtefaelleudlaeg: T(l, 'Ægtefælleudlæg', 'Release to the spouse'), uskiftet: T(l, 'Uskiftet bo eller privat skifte', 'Undivided estate or private administration'), privat: T(l, 'Privat skifte', 'Private administration') }[f];
    const afgift = f === 'privat' ? skifteafgift(v.netto) : 0;
    return {
      head: [T(l, 'Skifteform', 'Form of administration'), navn],
      rows: [[T(l, 'Retsafgift', 'Court fee'), f === 'privat' ? kr(afgift, l) : f === 'uskiftet' ? T(l, `${kr(skifteafgift(v.netto), l)} ved privat skifte`, `${kr(skifteafgift(v.netto), l)} for private administration`) : T(l, 'ingen skifteafgift', 'no administration fee')], ...(f === 'privat' || f === 'uskiftet' ? [[T(l, 'Boopgørelse til skifteretten senest', 'Estate account to the probate court by'), dateLongue(fr.boopgoerelse, l)] as [string, string], [T(l, 'Seneste skæringsdag', 'Latest closing date'), dateLongue(fr.skaeringsdag, l)] as [string, string]] : [[T(l, 'Grænse for boudlæg', 'Threshold for release'), kr(boudlaegGraense(jour), l)] as [string, string]])],
      note: T(l, 'Skifteretten afgør skifteformen på et møde eller pr. telefon. Privat skifte kræver, at alle arvinger er enige, og at boet kan betale gælden.', 'The probate court settles the form at a meeting or by telephone. Private administration requires all heirs to agree and the estate to be able to pay its debts.'),
      sources: T(l, 'Dødsboskifteloven §§ 18, 22, 25, 31 og 32; lov om retsafgifter; arveloven § 17.', 'Administration of Estates Act ss. 18, 22, 25, 31 and 32; Court Fees Act; Inheritance Act s. 17.'),
    };
  },
});
