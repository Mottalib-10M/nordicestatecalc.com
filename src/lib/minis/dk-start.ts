import { bundfradrag, boudlaegGraense, suppleringsarv } from '../engine/dk';
import P from '../../data/pays-dk.json';
import { T, money, lien, start } from './_kit';
import { BUILD_TODAY } from '../today';
const kr = money('dk');
export default (l: string) => {
  const p = (a: string, b: string) => lien(l, 'dk', a, b);
  const d = BUILD_TODAY;
  return start(l, T(l, 'Hvad gælder i din situation?', 'What applies in your situation?'), T(l, 'Hvad er der sket?', 'What has happened?'), [
    { label: T(l, 'Min ægtefælle er død', 'My spouse has died'), out: { head: [T(l, 'Du arver', 'You inherit'), T(l, 'halvdelen, når der er børn', 'half, when there are children')], rows: [[T(l, 'Du kan altid udtage op til', 'You can always take up to'), kr(suppleringsarv(d), l)], [T(l, 'Uskiftet bo', 'Undivided estate'), T(l, 'muligt med fælles børn', 'possible with joint children')], [T(l, 'Boafgift for ægtefælle', 'Estate duty for a spouse'), kr(0, l)]], go: [T(l, 'Vælg skifteform →', 'Choose how to settle the estate →'), p('doedsbo', 'estate-administration')] } },
    { label: T(l, 'En forælder er død', 'A parent has died'), out: { head: [T(l, 'Boafgift for børn', 'Estate duty for children'), T(l, '15 % over bundfradraget', '15% above the allowance')], rows: [[T(l, 'Bundfradrag i boet', 'Allowance for the estate'), kr(bundfradrag(d), l)], [T(l, 'Bo uden skifte op til', 'No administration up to'), kr(boudlaegGraense(d), l)], [T(l, 'Retsafgift ved privat skifte', 'Court fee for private administration'), kr(P.doedsbo.skifteafgift, l)]], go: [T(l, 'Regn boafgiften ud →', 'Work out the estate duty →'), p('arveafgift', 'inheritance-tax')] } },
    { label: T(l, 'Vi skal skilles', 'We are divorcing'), out: { head: [T(l, 'Enige om skilsmissen', 'If you both agree'), T(l, 'skilsmisse straks', 'divorce at once')], rows: [[T(l, 'Uenige', 'If you disagree'), T(l, `separation, så ${P.skilsmisse.separationManeder} måneder`, `separation, then ${P.skilsmisse.separationManeder} months`)], [T(l, 'Gebyr i dag', 'Fee today'), kr(P.skilsmisse.gebyr.filter((x) => x.from <= d).pop()!.v, l)]], go: [T(l, 'Regn dato og gebyr ud →', 'Work out the date and fee →'), p('skilsmisse', 'divorce')] } },
    { label: T(l, 'Jeg vil skrive testamente', 'I want to write a will'), out: { head: [T(l, 'Tvangsarv', 'Forced share'), T(l, 'en fjerdedel af arvelodden', 'a quarter of the statutory share')], rows: [[T(l, 'Frit', 'Free'), T(l, 'tre fjerdedele', 'three quarters')], [T(l, 'Form', 'Form'), T(l, `for notar, eller ${P.arv.testamentsvidner} vidner`, `before a notary, or ${P.arv.testamentsvidner} witnesses`)]], go: [T(l, 'Regn tvangsarven ud →', 'Work out the forced share →'), p('testamente', 'will-forced-share')] } },
    { label: T(l, 'Jeg vil lave fuldmagt', 'I want a power of attorney'), out: { head: [T(l, 'Fremtidsfuldmagt', 'Lasting power of attorney'), T(l, 'digitalt, og for notar', 'online, then before a notary')], rows: [[T(l, 'Notarafgift', 'Notary fee'), kr(P.notar.afgift, l)], [T(l, 'Sættes i kraft af', 'Brought into force by'), 'Familieretshuset']], go: [T(l, 'Se trinnene →', 'See the steps →'), p('fremtidsfuldmagt', 'lasting-power-of-attorney')] } },
  ]);
};
