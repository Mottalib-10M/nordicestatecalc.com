import { T, exemple, ouiNon } from './_kit';
import type { MiniSpec } from '../mini-types';
export default (l: string): MiniSpec => ({
  title: T(l, 'Oppfyller fremtidsfullmakten formkravene?', 'Does the lasting power of attorney meet the formal requirements?'),
  cta: '', exemple: () => exemple(l, T(l, ', her sjekkes en fremtidsfullmakt', ', here a lasting power of attorney is checked')),
  inputs: [
    ouiNon(l, 'skr', T(l, 'Er fullmakten skriftlig og underskrevet av deg?', 'Is it in writing and signed by you?')),
    ouiNon(l, 'vit', T(l, 'Var to vitner som du hadde godtatt, til stede sammen, og skrev de under mens du var til stede?', 'Were two witnesses you had accepted present together, and did they sign in your presence?')),
    ouiNon(l, 'fm', T(l, 'Er et av vitnene fullmektigen selv, eller fullmektigens ektefelle, samboer, foreldre, barn eller barnebarn?', 'Is one of the witnesses the attorney, or the attorney’s spouse, cohabitant, parent, child or grandchild?')),
    ouiNon(l, 'alder', T(l, 'Hadde du og begge vitnene fylt 18 år?', 'Were you and both witnesses aged 18 or over?')),
  ],
  run: (v) => {
    const feil: string[] = [];
    if (v.skr !== 1) feil.push(T(l, 'ikke skriftlig og underskrevet', 'not in writing and signed'));
    if (v.vit !== 1) feil.push(T(l, 'to vitner til stede sammen mangler', 'two witnesses present together are missing'));
    if (v.fm === 1) feil.push(T(l, 'fullmektigen og fullmektigens nærmeste kan ikke være vitner', 'the attorney and the attorney’s closest family cannot be witnesses'));
    if (v.alder !== 1) feil.push(T(l, 'alderskravet', 'the age requirement'));
    return {
      verdict: true,
      head: [T(l, 'Formkravene', 'The formal requirements'), feil.length ? T(l, 'ikke oppfylt', 'not met') : T(l, 'oppfylt', 'met')],
      rows: feil.length ? [[T(l, 'Mangler', 'Defects'), feil.join(', ')]] : [[T(l, 'Trer i kraft', 'Takes effect'), T(l, 'når du ikke lenger er i stand til å ivareta interessene dine', 'when you are no longer able to look after your interests')], [T(l, 'Stadfesting', 'Confirmation'), T(l, 'fullmektigen kan be statsforvalteren om det', 'the attorney may ask the County Governor for it')]],
      note: feil.length ? T(l, 'Er formkravene ikke fulgt, er dokumentet ugyldig som fremtidsfullmakt. Du kan opprette en ny så lenge du forstår hva fullmakten betyr.', 'If the formal requirements are not met, the document is invalid as a lasting power of attorney. You can make a new one as long as you understand what it means.') : T(l, 'Sjekken gjelder bare formkravene. Fullmakten må også si klart at den skal gjelde etter at du ikke lenger kan ivareta interessene dine. Stadfesting krever legeerklæring.', 'This check covers the formal requirements only. The document must also state clearly that it applies once you can no longer look after your interests. Confirmation requires a medical certificate.'),
      sources: T(l, 'Vergemålsloven §§ 79, 80, 81, 83 og 84.', 'Guardianship Act ss. 79, 80, 81, 83 and 84.'),
    };
  },
});
