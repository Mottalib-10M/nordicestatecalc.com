import { defineHome, type Helpers } from '../../lib/guide-types';
import { helpers } from '../../lib/helpers';
import type { Pays } from '../../lib/pays';

// Accueil anglais : les quatre pays côte à côte, chacun dans sa monnaie (helpers par pays).
const X = (p: Pays): Helpers => helpers('en', p);
const noMin = () => X('no').kr(X('no').P.arv.ektefelleMinG * X('no').M.G(X('no').today));
const noSam = () => X('no').kr(X('no').P.arv.samboerG * X('no').M.G(X('no').today));
const noTak = () => X('no').kr(X('no').P.arv.pliktdelTakG * X('no').M.G(X('no').today));
const dkBund = () => X('dk').kr(X('dk').M.bundfradrag(X('dk').today));
const dkSup = () => X('dk').kr(X('dk').M.suppleringsarv(X('dk').today));
const fiKyn = () => X('fi').kr(X('fi').M.asteikko().kynnys);
const sePbb = () => X('se').kr(X('se').P.arv.makeMinimumPbb * X('se').M.pbb(X('se').today));

export default defineHome({
  pays: 'se', mini: 'nordic-compare',
  sources: ['se:arvdabalken', 'se:aktenskapsbalken', 'no:arveloven', 'no:ekteskapsloven', 'dk:arveloven', 'dk:boafgiftSatser', 'fi:perintokaari', 'fi:perintoverotaulukko'],
  texte: {
    title: 'Nordic inheritance, wills and divorce calculators 2026',
    description: 'Inheritance, wills, estates and divorce in Sweden, Norway, Denmark and Finland in 2026: who inherits what, forced shares, inheritance tax and deadlines, by law.',
    h1: 'Inheritance and divorce in the Nordics: who gets what?',
    intro: 'Choose the country whose law applies, then enter the estate and the family. The calculator shows what the spouse and each child receive, the share a will cannot touch and the inheritance tax.',
    resume: () => `Sweden, Norway, Denmark and Finland answer the same family questions in four different ways, each in its own statute and its own currency. In Sweden a surviving spouse inherits everything before the joint children, who wait for a deferred share; the spouse is guaranteed ${sePbb()}. In Norway the spouse takes one quarter beside the children, with a minimum of ${noMin()}, and may instead keep the community property undivided. In Denmark the spouse takes half and can always take up to ${dkSup()} in total. In Finland the children inherit everything and the spouse keeps possession of the shared home. All four protect children against a will, but to different degrees: half the statutory share in Sweden and Finland, two thirds capped at ${noTak()} per child in Norway, a quarter in Denmark. Sweden and Norway charge no inheritance tax; Denmark charges estate duty above an allowance of ${dkBund()} for the estate, and Finland taxes each share from ${fiKyn()}. Every figure on this site is read from the statute or the authority that publishes it.`,
    faqs: () => [
      { q: 'Which Nordic country’s law applies to my estate?', a: 'Each calculator applies the domestic law of the country you choose. Which country’s law governs a cross-border estate depends on where the deceased lived, on nationality and on any choice of law made in a will, and the four countries do not all follow the same conflict rules. If the family, the home or the assets are spread over several countries, have that question settled by a lawyer before relying on a result.' },
      { q: 'Which Nordic countries have inheritance tax in 2026?', a: `Denmark and Finland. Denmark charges estate duty of 15 per cent on what close relatives inherit above an allowance of ${dkBund()} for the whole estate, and a spouse is exempt. Finland taxes each heir’s share from ${fiKyn()} on a progressive scale. Sweden and Norway have abolished inheritance tax, but a gain can be taxed when inherited property is later sold.` },
      { q: 'Do unmarried partners inherit in the Nordic countries?', a: `Hardly at all without a will. In Sweden, Denmark and Finland a cohabiting partner has no statutory right of inheritance; in Sweden the survivor can ask for a division of the shared home and household goods. In Norway a cohabitant who has, has had or is expecting a child with the deceased inherits four times the basic amount. Everywhere else, a will is needed.` },
      { q: 'Are the pages in English complete translations?', a: 'Each country’s pages exist in that country’s language and in English, with the same calculator and the same sources. Local legal terms are kept and explained, for example bouppteckning for the Swedish estate inventory or uskifte for the Norwegian undivided estate, because those are the words you will meet on forms and in letters from the authorities.' },
      { q: 'How often are the Nordic figures updated?', a: 'Whenever an official amount changes. The Swedish price base amount and the Danish thresholds change on the first of January, the Norwegian basic amount on the first of May, and fees when a new order is issued. Each amount is stored with the date from which it applies and the page it was read on. A figure for next year appears only once it has been adopted and published.' },
      { q: 'Can I rely on these results for a real estate or divorce?', a: 'The calculators apply the default rules of the statute to the figures you enter. A will, a marital agreement, earlier gifts or a court’s adjustment can change the outcome, and each page says where that matters. Use the result to prepare a meeting, check a proposal or understand a deadline; the decision belongs to the court or authority.' },
    ],
    avant: () => `
<h2>The four countries side by side</h2>
${X('se').table(['', 'Sweden', 'Norway', 'Denmark', 'Finland'], [
  ['Spouse, with joint children', 'everything, children wait', 'one quarter', 'half', 'nothing, keeps the home'],
  ['Spouse’s minimum', sePbb(), noMin(), `up to ${dkSup()}`, 'possession of the home'],
  ['Children’s reserved share', 'half their share', `two thirds, max ${noTak()} each`, 'a quarter of their share', 'half their share'],
  ['Unmarried partner', 'no inheritance', `${noSam()} with a joint child`, 'no inheritance', 'no inheritance'],
  ['Inheritance tax for a child', 'none', 'none', `15% above ${dkBund()} per estate`, `from ${fiKyn()} per share`],
  ['Will: witnesses', 'two, present together', 'two, together or separately', 'notary, or two together', 'two, present together'],
], 'Default rules, each in the country’s own currency', ['l', 'l', 'l', 'l', 'l'])}
<p>Until when the indexed amounts apply. Sweden (four price base amounts): ${X('se').valable(X('se').P.prisbasbelopp)} Norway (the basic amount, G, changes every 1 May): ${X('no').valable(X('no').P.G)} Denmark (thresholds of the Inheritance Act): ${X('dk').valable(X('dk').P.arv.suppleringsarv)} Denmark (estate duty allowance): ${X('dk').valable(X('dk').P.boafgift.bundfradrag)}</p>`,
    body: () => `
<h2>Sweden</h2>
<p>The ${X('se').src('arvdabalken', 'Swedish Inheritance Code')} lets the spouse inherit before the joint children, and the ${X('se').src('aktenskapsbalken', 'Marriage Code')} splits marital property equally on divorce or death. An estate inventory must be held within three months. Start with ${X('se').a('se-arvskifte', 'who inherits what')}, ${X('se').a('se-bouppteckning', 'the estate inventory')} or ${X('se').a('se-skilsmassa', 'divorce')}.</p>
<h2>Norway</h2>
<p>The ${X('no').src('arveloven', 'Norwegian Inheritance Act')} counts the spouse’s minimum and the cap on the children’s reserved share in the National Insurance basic amount (G), which changes every first of May. See ${X('no').a('no-arv', 'who inherits what')}, ${X('no').a('no-uskiftet-bo', 'the undivided estate')} and ${X('no').a('no-fremtidsfullmakt', 'the lasting power of attorney')}.</p>
<h2>Denmark</h2>
<p>The ${X('dk').src('arveloven', 'Danish Inheritance Act')} gives the spouse half, and the ${X('dk').src('boafgiftSatser', 'Ministry of Taxation')} publishes the estate duty allowance for each year. See ${X('dk').a('dk-arv', 'who inherits what')}, ${X('dk').a('dk-arveafgift', 'estate duty')} and ${X('dk').a('dk-doedsbo', 'how an estate is administered')}.</p>
<h2>Finland</h2>
<p>Under the ${X('fi').src('perintokaari', 'Finnish Code of Inheritance')} the children inherit and the survivor keeps the home; the ${X('fi').src('perintoverotaulukko', 'Tax Administration')} publishes the inheritance tax scale. See ${X('fi').a('fi-perinto', 'who inherits what')}, ${X('fi').a('fi-perukirja', 'the estate inventory')} and ${X('fi').a('fi-ositus', 'the property division')}.</p>
<h2>Nordic inheritance, wills and divorce calculators: how to read a result</h2>
<p>Each calculator starts from the same example, a married parent who dies leaving a spouse, two children and an estate, so that you can see the rule at work before typing your own figures. Amounts are shown in the currency of the country whose law is applied and are never converted. Amounts that are indexed every year carry the date from which they apply, and next year’s figure is added once it has been adopted.</p>`,
  },
});
