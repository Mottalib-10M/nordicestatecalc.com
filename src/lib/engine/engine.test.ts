import { describe, it, expect } from 'vitest';
import * as se from './se';
import * as no from './no';
import { plusMois } from './bareme';
describe('bareme', () => {
  it('fin de mois', () => { expect(plusMois('2026-11-30', 3)).toBe('2027-02-28'); expect(plusMois('2026-01-15', 1)).toBe('2026-02-15'); });
});
describe('se', () => {
  it('prisbasbelopp daté', () => { expect(se.pbb('2026-06-01')).toBe(59200); expect(se.pbb('2027-01-01')).toBe(59600); });
  it('arv sans conjoint : parts égales', () => { expect(se.arv({ kvarlatenskap: 900000, gift: false, gemensammaBarn: 3, sarkullbarn: 0, jour: '2026-06-01' }).perBarn).toBe(300000); });
  it('arv marié, enfants communs : tout au conjoint, efterarv', () => {
    const r = se.arv({ kvarlatenskap: 2000000, gift: true, gemensammaBarn: 2, sarkullbarn: 0, jour: '2026-06-01' });
    expect(r.make).toBe(2000000); expect(r.efterarvPerBarn).toBe(1000000);
  });
  it('arv : särkullbarn reçoit sa part, garantie 4 PBB prise sur elle', () => {
    const r = se.arv({ kvarlatenskap: 300000, gift: true, gemensammaBarn: 0, sarkullbarn: 1, egenDel: 0, jour: '2026-06-01' });
    expect(r.make).toBe(236800); expect(r.sarkullPerBarn).toBe(63200);
  });
  it('laglott = moitié', () => { expect(se.laglott(2000000, 2)).toEqual({ perBarn: 500000, totalt: 1000000, fritt: 1000000 }); });
  it('bouppteckning 3 + 1 mois', () => { expect(se.bouppteckningFrister('2026-11-26')).toEqual({ forrattning: '2027-02-26', inlamning: '2027-03-26' }); });
  it('dödsboanmälan', () => { expect(se.dodsboanmalanMojlig(20000, 30000, false)).toBe(true); expect(se.dodsboanmalanMojlig(20000, 30000, true)).toBe(false); });
  it('skilsmässa', () => { expect(se.skilsmassa('2026-03-01', true)).toEqual({ tidigast: '2026-09-01', senastFullfoljd: '2027-03-01' }); expect(se.betanketidKravs(false, false, false, false)).toBe(false); expect(se.betanketidKravs(false, false, true, false)).toBe(true); expect(se.betanketidKravs(false, true, true, true)).toBe(false); });
  it('bodelning : dettes déduites, plancher 0', () => { expect(se.bodelning({ gods: 1000000, skulder: 200000 }, { gods: 100000, skulder: 300000 })).toEqual({ andelA: 800000, andelB: 0, lott: 400000, aBetalarB: 400000 }); });
  it('sambo : minimum 2 PBB au décès', () => { expect(se.samboDelning(100000, 0, true, '2026-06-01').efterlevande).toBe(100000); expect(se.samboDelning(400000, 0, true, '2026-06-01').efterlevande).toBe(200000); });
});
describe('no', () => {
  it('G au 1er mai', () => { expect(no.G('2026-04-30')).toBe(130160); expect(no.G('2026-05-01')).toBe(136549); });
  it('ektefelle 1/4, min 4 G', () => {
    expect(no.arv({ formue: 4000000, ektefelle: true, samboerFellesBarn: false, barn: 2, foreldre: false, jour: '2026-06-01' }).partner).toBe(1000000);
    expect(no.arv({ formue: 2000000, ektefelle: true, samboerFellesBarn: false, barn: 2, foreldre: false, jour: '2026-06-01' }).partner).toBe(4 * 136549);
    expect(no.arv({ formue: 300000, ektefelle: true, samboerFellesBarn: false, barn: 2, foreldre: false, jour: '2026-06-01' }).partner).toBe(300000);
  });
  it('ektefelle sans enfants : 1/2 min 6 G ; tout sans parents', () => {
    expect(no.arv({ formue: 1000000, ektefelle: true, samboerFellesBarn: false, barn: 0, foreldre: true, jour: '2026-06-01' }).partner).toBe(819294);
    expect(no.arv({ formue: 1000000, ektefelle: true, samboerFellesBarn: false, barn: 0, foreldre: false, jour: '2026-06-01' }).partner).toBe(1000000);
  });
  it('pliktdel 2/3 plafonnée à 15 G', () => {
    expect(no.pliktdel(3000000, 2, '2026-06-01').perBarn).toBe(1000000);
    expect(no.pliktdel(9000000, 1, '2026-06-01').perBarn).toBe(15 * 136549);
  });
  it('uskifte 60 jours, skilsmisse', () => { expect(no.uskifteFrist('2026-11-26')).toBe('2027-01-25'); expect(no.skilsmisseDato('2026-02-10', true)).toBe('2027-02-10'); expect(no.skilsmisseDato('2026-02-10', false)).toBe('2028-02-10'); });
  it('likedeling', () => { expect(no.likedeling({ formue: 1000000, gjeld: 0, saereie: 200000 }, { formue: 0, gjeld: 0, saereie: 0 })).toEqual({ a: 600000, b: 400000, aBetalerB: 400000 }); });
});
