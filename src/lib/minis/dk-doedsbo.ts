import { skifteform, skifteafgift, doedsboFrister, boudlaegGraense, connu } from '../engine/dk';
import P from '../../data/pays-dk.json';
import { T, EX, money, exemple, amt, JN, dateIn, isoV, dateLongue, valable } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('dk');
export default (l: string): MiniSpec => ({
  title: T(l, 'Hvilken skifteform, og hvad koster den?', 'Which form of administration, and what does it cost?'),
  cta: '', exemple: () => exemple(l),
  // Dødsboskifteloven (lta-2021-1807.txt) : § 7 « Skifteretten indkalder snarest muligt … til et møde » ; boopgørelsen « senest 15 måneder efter dødsdagen » ; arveloven (lta-2021-1347.txt) : formueoversigt « inden 6 måneder ».
  ensuite: { texte: T(l, 'Skifteretten indkalder snarest muligt de nærmeste pårørende til et møde, hvor der tages stilling til, hvordan boet skal behandles.', 'The probate court (skifteretten) calls the nearest relatives to a meeting as soon as possible, where it is decided how the estate is to be handled.'), lien: [T(l, 'Dødsfald (borger.dk) →', 'Death (borger.dk, in Danish) →'), P.sources.borgerDoedsfald.url] },
  inputs: [
    amt('dk', 'netto', T(l, 'Boets aktiver efter begravelse og pantegæld', 'Estate assets after the funeral and secured debts'), EX.dk.estate, { remember: 'nec-dk-formue' }),
    // Personnage d'exemple du site (marié, deux enfants communs) : ces trois champs gardent leur valeur d'avance.
    { id: 'ae', label: T(l, 'Efterlader afdøde en ægtefælle?', 'Does the deceased leave a spouse?'), def: 1, options: JN(l) },
    { id: 'faelles', label: T(l, 'Har afdøde og ægtefællen fælles børn?', 'Did the deceased and the spouse have children together?'), def: 1, options: JN(l), showIf: (v) => v.ae === 1 },
    { id: 'saer', label: T(l, 'Har afdøde børn, som ikke er ægtefællens?', 'Did the deceased have children who are not the spouse’s?'), def: 0, options: JN(l), showIf: (v) => v.ae === 1 },
    amt('dk', 'egen', T(l, 'Ægtefællens egen formue', 'The spouse’s own assets'), EX.dk.spouseOwn, { avance: true, decisif: true, showIf: (v) => v.ae === 1 }),
    ...dateIn(l, T(l, 'Dødsdag (dag i måneden)', 'Date of death (day of the month)')).map((i) => ({ ...i, avance: true })),
  ],
  run: (v) => {
    const jour = isoV(v);
    const f = skifteform({ netto: v.netto, aegtefaelle: v.ae === 1, faellesBoern: v.ae === 1 && v.faelles === 1, saerBoern: v.saer === 1, egen: v.egen, jour });
    const fr = doedsboFrister(jour);
    const navn = { boudlaeg: T(l, 'Boudlæg uden skifte', 'Release without administration'), aegtefaelleudlaeg: T(l, 'Ægtefælleudlæg', 'Release to the spouse'), uskiftet: T(l, 'Uskiftet bo eller privat skifte', 'Undivided estate or private administration'), privat: T(l, 'Privat skifte', 'Private administration') }[f];
    const skifte = f === 'privat' || f === 'uskiftet';
    // Seuils datés par le jour du décès : si l'année choisie n'est pas dans les paramètres, l'outil le dit.
    const ok = connu(P.doedsbo.boudlaeg, jour) && connu(P.arv.suppleringsarv, jour);
    return {
      head: [T(l, 'Skifteform', 'Form of administration'), navn],
      ...(ok ? {} : { alert: T(l, `Beløbsgrænserne for dødsfald i ${v.a} er ikke offentliggjort endnu. Skifteformen er her bedømt efter de senest offentliggjorte grænser.`, `The thresholds for deaths in ${v.a} have not been published yet. The form shown here is assessed against the latest published thresholds.`) }),
      rows: [[T(l, 'Retsafgift', 'Court fee'), f === 'privat' ? kr(skifteafgift(v.netto), l) : f === 'uskiftet' ? T(l, `${kr(skifteafgift(v.netto), l)} ved privat skifte`, `${kr(skifteafgift(v.netto), l)} for private administration`) : T(l, 'ingen skifteafgift', 'no administration fee')], ...(skifte ? [[T(l, 'Boopgørelse til skifteretten senest', 'Estate account to the probate court by'), dateLongue(fr.boopgoerelse, l)] as [string, string], [T(l, 'Seneste skæringsdag', 'Latest closing date'), dateLongue(fr.skaeringsdag, l)] as [string, string]] : [[T(l, `Grænse for boudlæg, dødsfald i ${v.a}`, `Threshold for release, deaths in ${v.a}`), ok ? kr(boudlaegGraense(jour), l) : T(l, 'ikke offentliggjort', 'not published')] as [string, string]])],
      note: `${T(l, 'Skifteretten indkalder de nærmeste pårørende til et møde, hvor der tages stilling til skifteformen; mødet kan undlades. Privat skifte kræver, at alle arvinger anmoder om det, og at boet kan betale gælden.', 'The probate court calls the nearest relatives to a meeting where the form is settled; the meeting may be dispensed with. Private administration requires all heirs to ask for it and the estate to be able to pay its debts.')}${v.ae === 1 && v.saer === 1 ? T(l, ' Uskiftet bo kræver samtykke fra de børn, der ikke er ægtefællens.', ' An undivided estate needs the consent of the children who are not the spouse’s.') : ''}${skifte ? T(l, ' Tillægget til retsafgiften afhænger af arvebeholdningen i boopgørelsen og betales ikke ved forenklet privat skifte.', ' The supplement to the court fee depends on the net estate in the estate account and is not charged in a simplified private administration.') : ''}${ok ? ` ${T(l, 'Beløbsgrænserne: ', 'The thresholds: ')}${valable(l, P.doedsbo.boudlaeg, jour)}` : ''}`,
      ...(skifte ? { ensuite: { texte: f === 'uskiftet' ? T(l, `Vælger ægtefællen uskiftet bo, skal formueoversigten til skifteretten inden 6 måneder efter dødsfaldet. Ved privat skifte sendes boopgørelsen til skifteretten senest ${dateLongue(fr.boopgoerelse, l)}.`, `If the spouse keeps the estate undivided, the statement of assets goes to the probate court within 6 months of the death. In a private administration the estate account goes to the probate court by ${dateLongue(fr.boopgoerelse, l)}.`) : T(l, `Send boopgørelsen til skifteretten senest ${dateLongue(fr.boopgoerelse, l)}.`, `Send the estate account to the probate court by ${dateLongue(fr.boopgoerelse, l)}.`), lien: [T(l, 'Dødsfald (borger.dk) →', 'Death (borger.dk, in Danish) →'), P.sources.borgerDoedsfald.url] as [string, string] } } : {}),
      sources: T(l, 'Dødsboskifteloven §§ 7, 18, 22, 25, 31 og 32; lov om retsafgifter § 27; arveloven §§ 11, 17 og 18.', 'Administration of Estates Act ss. 7, 18, 22, 25, 31 and 32; Court Fees Act s. 27; Inheritance Act ss. 11, 17 and 18.'),
    };
  },
});
