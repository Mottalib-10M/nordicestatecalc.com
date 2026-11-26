import { perunkirjoitus } from '../engine/fi';
import { T, exemple, dateIn, isoV, dateLongue } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: string): MiniSpec => ({
  title: T(l, 'Perunkirjoituksen ja perukirjan määräpäivät', 'Deadlines for the estate inventory and the deed'),
  cta: '', exemple: () => exemple(l),
  inputs: dateIn(l, T(l, 'Kuolinpäivä (päivä)', 'Date of death (day of the month)')),
  run: (v) => {
    const r = perunkirjoitus(isoV(v));
    return {
      head: [T(l, 'Perunkirjoitus viimeistään', 'Inventory meeting by'), dateLongue(r.viimeistaan, l)],
      rows: [[T(l, 'Perukirja Verohallinnolle viimeistään', 'Deed to the Tax Administration by'), dateLongue(r.verolle, l)], [T(l, 'Toimittajat', 'Carried out by'), T(l, 'kaksi uskottua miestä', 'two trusted persons')]],
      note: T(l, 'Jälkimmäinen päivä lasketaan viimeisestä sallitusta perunkirjoituspäivästä; jos perunkirjoitus pidetään aiemmin, kuukausi alkaa siitä. Lisäaikaa haetaan Verohallinnolta ennen kolmen kuukauden päättymistä.', 'The second date is counted from the last permitted day for the meeting; if it is held earlier, the month runs from then. An extension is requested from the Tax Administration before the three months are over.'),
      sources: T(l, 'Perintökaari 20:1–2; perintö- ja lahjaverolaki 29 §.', 'Code of Inheritance ch. 20 ss. 1–2; Inheritance and Gift Tax Act s. 29.'),
    };
  },
});
