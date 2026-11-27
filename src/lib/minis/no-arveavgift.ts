import P from '../../data/pays-no.json';
import { T, EX, money, amt, ouiNon } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('no');
export default (l: string): MiniSpec => ({
  title: T(l, 'Arveavgift og gevinst ved salg av arvet eiendom', 'Inheritance tax and the gain on selling inherited property'),
  cta: '', exemple: T(l, `Eksempel: arvingene selger den arvede eiendommen for ${kr(EX.no.estate, l)}`, `Example: the heirs sell the inherited property for ${kr(EX.no.estate, l)}`),
  // Skatteetaten : « Du skal ikke sende inn arve- eller gavemelding for arv eller gave du har fått i 2014 eller senere » (reports/sources-brut/no/skatteetaten-gave-og-arv.txt).
  ensuite: { texte: T(l, 'Du sender ingen arvemelding: det gjelder all arv og gave fra 2014 eller senere. Skatteetaten forklarer hva som gjelder når du selger.', 'You file no inheritance return: that applies to every inheritance or gift received in 2014 or later. The Tax Administration explains what applies when you sell.'), lien: [T(l, 'Gave og arv (skatteetaten.no) →', 'Gifts and inheritance (skatteetaten.no, in Norwegian) →'), P.sources.arveavgift.url] },
  inputs: [
    amt('no', 'pris', T(l, 'Salgssum', 'Sale price'), EX.no.estate, { remember: 'nec-no-formue' }),
    ouiNon(l, 'fri', T(l, 'Kunne avdøde ha solgt boligen eller fritidsboligen skattefritt på dødsdagen?', 'Could the deceased have sold the home or holiday home tax-free on the day of death?')),
    amt('no', 'kost', T(l, 'Avdødes inngangsverdi (kjøpesum og påkostninger)', 'The deceased’s cost base (price and improvements)'), EX.no.spouseOwn, { showIf: (v) => v.fri === 2 }),
    amt('no', 'verdi', T(l, 'Antatt salgsverdi da du arvet', 'Estimated market value when you inherited'), EX.no.estate, { showIf: (v) => v.fri === 1 }),
  ],
  run: (v) => {
    const inn = v.fri === 1 ? v.verdi : v.kost;
    return {
      head: [T(l, 'Arveavgift', 'Inheritance tax'), kr(0, l)],
      rows: [[T(l, 'Din inngangsverdi', 'Your cost base'), kr(inn, l)], [T(l, 'Gevinst som kan være skattepliktig ved salg', 'Gain that may be taxable on sale'), kr(Math.max(0, v.pris - inn), l)]],
      note: v.fri === 1 ? T(l, 'Når avdøde kunne ha solgt eiendommen uten gevinstbeskatning, settes inngangsverdien din til antatt salgsverdi da du arvet. For alminnelig gårdsbruk og skogbruk er det tre firedeler av salgsverdien.', 'Where the deceased could have sold the property without tax on the gain, your cost base is the estimated market value when you inherited. For an ordinary farm or forest it is three quarters of that value.') : T(l, 'Du trer inn i avdødes inngangsverdi (skattemessig kontinuitet). Gevinsten er ikke skattepliktig hvis du selv oppfyller vilkårene for skattefritt salg av egen bolig eller fritidsbolig. Skattesatsen står hos Skatteetaten.', 'You step into the deceased’s cost base (tax continuity). The gain is not taxable if you yourself meet the conditions for a tax-free sale of your own home or holiday home. The tax rate is published by the Tax Administration.'),
      sources: T(l, 'Skatteloven §§ 5-50, 9-3 og 9-7; Skatteetaten (arveavgift er fjernet).', 'Taxation Act ss. 5-50, 9-3 and 9-7; Norwegian Tax Administration (inheritance tax abolished).'),
    };
  },
});
