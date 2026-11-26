import P from '../../data/pays-dk.json';
import { T, money, exemple, JN } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('dk');
export default (l: string): MiniSpec => ({
  title: T(l, 'Fremtidsfuldmagt: hvad mangler, og hvad koster det?', 'Lasting power of attorney: what is missing, and what does it cost?'),
  cta: '', exemple: () => exemple(l, T(l, ', her oprettes en fremtidsfuldmagt', ', here a lasting power of attorney is set up')),
  inputs: [
    { id: 'reg', label: T(l, 'Er den oprettet i Fremtidsfuldmagtsregistret?', 'Has it been created in the Register of Lasting Powers of Attorney?'), def: 1, options: JN(l) },
    { id: 'notar', label: T(l, 'Har du vedkendt dig den for en notar?', 'Have you acknowledged it before a notary?'), def: 0, options: JN(l) },
    { id: 'fm', label: T(l, 'Er den, du udpeger, fyldt 18 år?', 'Is the person you appoint 18 or over?'), def: 1, options: JN(l) },
  ],
  run: (v) => {
    const mangler: string[] = [];
    if (v.reg !== 1) mangler.push(T(l, 'oprettelse i registret', 'creation in the register'));
    if (v.notar !== 1) mangler.push(T(l, 'vedkendelse for notar', 'acknowledgement before a notary'));
    if (v.fm !== 1) mangler.push(T(l, 'en fuldmægtig på 18 år', 'an attorney aged 18'));
    return {
      head: [T(l, 'Notarafgift ved oprettelsen', 'Notary fee when it is set up'), kr(P.notar.afgift, l)],
      rows: [[T(l, 'Mangler', 'Still to do'), mangler.length ? mangler.join(', ') : T(l, 'intet: fuldmagten er oprettet', 'nothing: the power is set up')], [T(l, 'Sættes i kraft', 'Brought into force'), T(l, 'af Familieretshuset, med lægeerklæring', 'by Familieretshuset, with a medical certificate')], [T(l, 'Gebyr for ikraftsættelse, betales senere', 'Fee to bring it into force, paid later'), kr(P.fremtidsfuldmagt.ikraftsaettelseGebyr, l)]],
      note: T(l, 'Beløbet er retsafgiften for notarforretningen. En advokats honorar for at skrive fuldmagten kommer oveni og er ikke reguleret.', 'The amount is the court fee for the notarial act. A lawyer’s fee for drafting the document comes on top and is not regulated.'),
      sources: T(l, 'Lov om fremtidsfuldmagter §§ 3, 4, 5 og 7; lov om retsafgifter (notarialforretninger).', 'Act on Lasting Powers of Attorney ss. 3, 4, 5 and 7; Court Fees Act (notarial acts).'),
    };
  },
});
