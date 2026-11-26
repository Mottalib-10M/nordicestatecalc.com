import { T, EX, money, exemple, amt, JN } from './_kit';
import type { MiniSpec } from '../mini-types';
const kr = money('no');
export default (l: string): MiniSpec => ({
  title: T(l, 'Arveavgift og gevinst ved salg av arvet eiendom', 'Inheritance tax and the gain on selling inherited property'),
  cta: '', exemple: () => exemple(l, T(l, ', arvingene selger eiendommen', ', the heirs sell the property')),
  inputs: [
    amt('no', 'pris', T(l, 'Salgssum', 'Sale price'), EX.no.estate, { remember: 'nec-no-formue' }),
    { id: 'fri', label: T(l, 'Kunne avdøde solgt boligen skattefritt?', 'Could the deceased have sold the home tax-free?'), def: 0, options: JN(l) },
    amt('no', 'kost', T(l, 'Avdødes inngangsverdi (kjøpesum og påkostninger)', 'The deceased’s cost base (price and improvements)'), EX.no.spouseOwn, { showIf: (v) => v.fri !== 1 }),
    amt('no', 'verdi', T(l, 'Markedsverdi da du arvet', 'Market value when you inherited'), EX.no.estate, { showIf: (v) => v.fri === 1 }),
  ],
  run: (v) => {
    const inn = v.fri === 1 ? v.verdi : v.kost;
    return {
      head: [T(l, 'Arveavgift', 'Inheritance tax'), kr(0, l)],
      rows: [[T(l, 'Din inngangsverdi', 'Your cost base'), kr(inn, l)], [T(l, 'Gevinst som kan være skattepliktig ved salg', 'Gain that may be taxable on sale'), kr(Math.max(0, v.pris - inn), l)]],
      note: v.fri === 1 ? T(l, 'Når avdøde kunne solgt boligen skattefritt, settes inngangsverdien til antatt salgsverdi da du arvet.', 'Where the deceased could have sold the home tax-free, your cost base is the estimated market value when you inherited.') : T(l, 'Du trer inn i avdødes inngangsverdi (kontinuitet). Gevinsten skattlegges som alminnelig inntekt hvis du ikke selv oppfyller vilkårene for skattefritt salg; satsen finner du hos Skatteetaten.', 'You step into the deceased’s cost base (continuity). The gain is taxed as general income unless you yourself qualify for a tax-free sale; see the Tax Administration for the rate.'),
      sources: T(l, 'Skatteloven §§ 9-3 og 9-7; Skatteetaten (arveavgiften er fjernet).', 'Taxation Act ss. 9-3 and 9-7; Norwegian Tax Administration (inheritance tax abolished).'),
    };
  },
});
