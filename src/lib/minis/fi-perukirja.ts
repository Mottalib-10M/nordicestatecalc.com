import { perunkirjoitus } from '../engine/fi';
import P from '../../data/pays-fi.json';
import { T, dateIn, isoV, dateLongue } from './_kit';
import type { MiniSpec } from '../mini-types';
// vero.fi, « Lähetä kopio perukirjasta Verohallintoon » (reports/sources-brut/fi/vero-perunkirjoitus_ja_perukirj.txt).
const seuraava = (l: string, pv?: string) => ({ texte: T(l, `Sopikaa perunkirjoitustilaisuudessa, kuka lähettää kopion perukirjasta ja sen liitteet Verohallintoon, ${pv ? `viimeistään ${pv}` : 'kuukauden kuluessa perunkirjoituksesta'}. Alkuperäinen perukirja jää teille: sitä tarvitaan esimerkiksi pankissa.`, `At the inventory meeting, agree who sends a copy of the deed and its attachments to the Tax Administration, ${pv ? `by ${pv} at the latest` : 'within one month of the inventory'}. Keep the original: it is needed, for example, at the bank.`), lien: [T(l, 'Näin lähetät perukirjan (vero.fi) →', 'How to send the deed (vero.fi, in Finnish) →'), P.sources.veroPerukirja.url] as [string, string] });
export default (l: string): MiniSpec => ({
  ensuite: seuraava(l),
  title: T(l, 'Perunkirjoituksen ja perukirjan määräpäivät', 'Deadlines for the estate inventory and the inventory deed'),
  cta: '', exemple: T(l, 'Esimerkki: kuolinpäivä on tänään', 'Example: the death was today'),
  inputs: dateIn(l, T(l, 'Kuolinpäivä (päivä)', 'Date of death (day of the month)')),
  run: (v) => {
    const r = perunkirjoitus(isoV(v));
    return {
      head: [T(l, 'Perunkirjoitus viimeistään', 'Estate inventory by'), dateLongue(r.viimeistaan, l)],
      rows: [[T(l, 'Perukirja Verohallinnolle viimeistään', 'Inventory deed to the Tax Administration by'), dateLongue(r.verolle, l)], [T(l, 'Toimittajat', 'Carried out by'), T(l, `${P.perinto.todistajat} uskottua miestä`, `${P.perinto.todistajat} trusted persons (uskotut miehet)`)]],
      note: T(l, `Jälkimmäinen päivä on laskettu viimeisestä sallitusta perunkirjoituspäivästä; jos perunkirjoitus toimitetaan aiemmin, kuukausi lasketaan siitä. Lisäaikaa perunkirjoitukseen haetaan Verohallinnolta ennen kuin kuolemasta on kulunut ${P.perinto.perunkirjoitusKk} kuukautta.`, `The second date is counted from the last permitted day for the inventory; if it is held earlier, the month runs from then. More time for the inventory is requested from the Tax Administration before ${P.perinto.perunkirjoitusKk} months have passed since the death.`),
      ensuite: seuraava(l, dateLongue(r.verolle, l)),
      sources: T(l, 'Perintökaari 20:1–2; perintö- ja lahjaverolaki 29 §; vero.fi (perunkirjoitus ja perukirja).', 'Code of Inheritance ch. 20 ss. 1–2; Inheritance and Gift Tax Act s. 29; vero.fi (estate inventory).'),
    };
  },
});
