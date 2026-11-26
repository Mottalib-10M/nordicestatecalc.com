import { T, exemple, JN } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: string): MiniSpec => ({
  title: T(l, 'Er fremtidsfullmakten gyldig?', 'Is the lasting power of attorney valid?'),
  cta: '', exemple: () => exemple(l, T(l, ', her sjekkes en fremtidsfullmakt', ', here a lasting power of attorney is checked')),
  inputs: [
    { id: 'skr', label: T(l, 'Er den skriftlig og underskrevet av deg?', 'Is it in writing and signed by you?'), def: 1, options: JN(l) },
    { id: 'vit', label: T(l, 'Var to vitner til stede samtidig og skrev under?', 'Were two witnesses present together, and did they sign?'), def: 1, options: JN(l) },
    { id: 'fm', label: T(l, 'Er fullmektigen et av vitnene?', 'Is the attorney one of the witnesses?'), def: 0, options: JN(l) },
    { id: 'alder', label: T(l, 'Var du og vitnene fylt 18 år?', 'Were you and the witnesses aged 18 or over?'), def: 1, options: JN(l) },
  ],
  run: (v) => {
    const feil: string[] = [];
    if (v.skr !== 1) feil.push(T(l, 'ikke skriftlig', 'not in writing'));
    if (v.vit !== 1) feil.push(T(l, 'to vitner mangler', 'two witnesses missing'));
    if (v.fm === 1) feil.push(T(l, 'fullmektigen kan ikke være vitne', 'the attorney cannot be a witness'));
    if (v.alder !== 1) feil.push(T(l, 'aldersvilkåret', 'the age requirement'));
    return {
      verdict: true,
      head: [T(l, 'Formkravene', 'The form requirements'), feil.length ? T(l, 'ikke oppfylt', 'not met') : T(l, 'oppfylt', 'met')],
      rows: feil.length ? [[T(l, 'Mangler', 'Defects'), feil.join(', ')]] : [[T(l, 'Trer i kraft', 'Takes effect'), T(l, 'når du ikke lenger kan ivareta interessene dine', 'when you can no longer look after your interests')], [T(l, 'Stadfesting', 'Confirmation'), T(l, 'fullmektigen kan be statsforvalteren om det', 'the attorney may ask the County Governor')]],
      note: feil.length ? T(l, 'Lag en ny fullmakt som oppfyller formkravene mens du fortsatt kan.', 'Make a new document that meets the requirements while you still can.') : T(l, 'Banker og Kartverket ber ofte om stadfesting, som krever legeerklæring.', 'Banks and the land registry often ask for confirmation, which requires a medical certificate.'),
      sources: T(l, 'Vergemålsloven §§ 79, 81, 83 og 84.', 'Guardianship Act ss. 79, 81, 83 and 84.'),
    };
  },
});
