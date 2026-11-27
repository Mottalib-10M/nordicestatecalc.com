/** Outil de l'accueil anglais et de /embed/ : la même famille dans les quatre pays (seul outil multi-pays du site). */
import * as se from '../engine/se';
import * as no from '../engine/no';
import * as dk from '../engine/dk';
import * as fi from '../engine/fi';
import { money, exemple, JN, N4, valable, dateLongue, lien } from './_kit';
import { PP } from '../engine/params';
import { BUILD_TODAY } from '../today';
import { PAYS, PAYS_LISTE, type Pays } from '../pays';
import type { MiniSpec } from '../mini-types';
// Premier pas après le décès, par pays : skv-bouppteckning (SE, 4 mois), domstol-hva-ma-arvinger-gjore (NO, 60 jours), dødsboskifteloven §§ 4, 7 (DK), vero-perunkirjoitus (FI, 3 mois + 1 mois) (reports/sources-brut/).
const FORSTE: Record<Pays, (l: string) => { texte: string; lien: [string, string] }> = {
  se: (l) => ({ texte: 'File the estate inventory (bouppteckning) with the Swedish Tax Agency within four months of the death.', lien: ['Estate inventory deadlines →', lien(l, 'se', 'bouppteckning', 'estate-inventory')] }),
  no: () => ({ texte: 'The heirs choose how the estate is settled and send the form to the district court dealing with the death within 60 days.', lien: ['Forms of estate settlement (domstol.no, in Norwegian) →', PP.no.sources.domstolSkifte.url] }),
  dk: (l) => ({ texte: 'The probate court (skifteretten) calls the closest relatives to a meeting as soon as possible after the death.', lien: ['Danish estate: form and cost →', lien(l, 'dk', 'doedsbo', 'estate-administration')] }),
  fi: (l) => ({ texte: 'Hold the estate inventory (perunkirjoitus) within three months of the death, then send the deed to the Tax Administration within one month of it.', lien: ['Estate inventory deadlines →', lien(l, 'fi', 'perukirja', 'estate-inventory')] }),
};
export default (l: string): MiniSpec => ({
  title: 'Who inherits what in Sweden, Norway, Denmark or Finland?',
  cta: '', exemple: () => exemple(l),
  sansEnsuite: 'the first step depends on the country chosen: each answer carries its own (out.ensuite)',
  inputs: [
    { id: 'land', label: 'Country whose law applies', def: 0, choisir: 'Choose the country', rapides: ['1', '2', '3', '4'], options: PAYS_LISTE.map((p, i) => ({ value: String(i + 1), label: PAYS[p].nomEn })) },
    { id: 'estate', label: 'The deceased’s net estate, in that country’s currency', def: 2000000, max: 1000000000, remember: 'nec-en-estate' },
    { id: 'gift', label: 'Was the deceased married?', def: 1, options: JN(l) },
    { id: 'barn', label: 'Children (all with the surviving spouse)', def: 2, options: N4(l) },
  ],
  run: (v) => {
    const p: Pays | undefined = PAYS_LISTE[v.land - 1];
    if (!p) return { head: ['', ''], rows: [], vide: true };
    const kr = (x: number) => money(p)(x, l);
    const g = v.gift === 1, n = v.barn, d = BUILD_TODAY;
    let spouse = 0, child = 0, reserved = 0, tax = 0, note = '', src = '';
    if (p === 'se') {
      const r = se.arv({ kvarlatenskap: v.estate, gift: g, gemensammaBarn: n, sarkullbarn: 0, jour: d });
      spouse = r.make; child = g ? 0 : r.perBarn; reserved = se.laglott(v.estate, n).perBarn;
      note = g && n ? `The spouse inherits with free right of disposal; each child holds a deferred share worth ${kr(r.efterarvPerBarn)} today. No inheritance tax.` : 'No inheritance tax in Sweden.';
      src = 'Swedish Inheritance Code ch. 2, 3 and 7.';
    } else if (p === 'no') {
      const r = no.arv({ formue: v.estate, ektefelle: g, samboerFellesBarn: false, barn: n, foreldre: true, jour: d });
      spouse = r.partner; child = r.perBarn; reserved = no.pliktdel(v.estate, n, d).perBarn;
      note = 'The spouse may instead keep the community property undivided (uskifte). No inheritance tax in Norway.';
      src = 'Norwegian Inheritance Act ss. 4, 8, 9 and 50; basic amount (G) from NAV.';
    } else if (p === 'dk') {
      const r = dk.arv({ formue: v.estate, aegtefaelle: g, boern: n, jour: d });
      spouse = r.aegtefaelle; child = r.perBarn; reserved = dk.tvangsarv(v.estate, n, g, d).perBarn;
      tax = n ? dk.boafgift(child * n, d).afgift / n : 0;
      note = 'Estate duty is 15% of what the children inherit together above one allowance for the estate; the spouse is exempt.';
      src = 'Danish Inheritance Act ss. 1, 5, 9 and 11; Estate Duty Act ss. 1, 3 and 6.';
    } else {
      const r = fi.perinto({ jaamisto: v.estate, puoliso: g, lapset: n });
      spouse = r.puoliso; child = r.perLapsi; reserved = r.lakiosa;
      tax = n ? fi.perintovero(child, 1).vero : 0;
      note = g && n ? 'The spouse does not inherit but keeps possession of the shared home, and receives half of the marital property in the division.' : `Inheritance tax follows the class I scale that applies to deaths from ${dateLongue(fi.asteikko()!.from, l)}.`;
      src = 'Finnish Code of Inheritance ch. 2, 3 and 7; Inheritance and Gift Tax Act s. 14.';
    }
    return {
      head: g && !(n && spouse === 0) ? ['The spouse inherits', kr(spouse)] : n ? ['Each child inherits', kr(child)] : ['To parents or siblings', kr(v.estate)],
      rows: n ? [...(g && spouse > 0 ? [['Each child inherits now', kr(child)] as [string, string]] : g ? [['The spouse inherits', 'nothing by law'] as [string, string]] : []), ['A child’s reserved share against a will', kr(reserved)], ['Inheritance tax on one child’s share', kr(tax)]] : [],
      // Montants indexés (prisbasbelopp, G, seuils danois) : l'écran dit jusqu'à quand ils valent.
      note: [note, p === 'se' ? valable(l, PP.se.prisbasbelopp) : p === 'no' ? valable(l, PP.no.G) : p === 'dk' ? valable(l, PP.dk.arv.suppleringsarv) : ''].filter(Boolean).join(' '), sources: src,
      ensuite: FORSTE[p](l),
      go: [`All ${PAYS[p].nomEn} calculators →`, `/en/#${PAYS[p].segmentEn}`],
    };
  },
});
