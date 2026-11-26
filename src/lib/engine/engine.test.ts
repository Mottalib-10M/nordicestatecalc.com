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
import * as dk from './dk';
import * as fi from './fi';
describe('se (suite)', () => {
  it('stämpelskatt : gåva sous 85 % exonérée, sinon 15 kr par millier entier', () => {
    expect(se.stampelskatt(500000, 1000000).pliktig).toBe(false);
    expect(se.stampelskatt(900500, 1000000)).toMatchObject({ pliktig: true, underlag: 1000000, skatt: 15000 });
    expect(se.stampelskatt(1200999, 1000000).skatt).toBe(18000);
  });
  it('kapitalvinst : 22/30 × 30 % = 22 %', () => { const r = se.kapitalvinst(3000000, 1000000, 200000, 100000); expect(r.vinst).toBe(1700000); expect(r.skatt).toBeCloseTo(374000, 6); });
});
describe('dk', () => {
  it('arv : moitié au conjoint, suppleringsarv 950 000 kr en 2026', () => {
    expect(dk.arv({ formue: 2000000, aegtefaelle: true, boern: 2, egen: 1000000, jour: '2026-06-01' })).toMatchObject({ aegtefaelle: 1000000, perBarn: 500000 });
    expect(dk.arv({ formue: 600000, aegtefaelle: true, boern: 2, egen: 100000, jour: '2026-06-01' })).toMatchObject({ aegtefaelle: 600000, perBarn: 0, supplering: true });
    expect(dk.arv({ formue: 900000, aegtefaelle: false, boern: 3, jour: '2026-06-01' }).perBarn).toBe(300000);
  });
  it('tvangsarv : un quart, plafond 1 580 000 kr', () => {
    expect(dk.tvangsarv(2000000, 2, true, '2026-06-01')).toEqual({ perBarn: 125000, aegtefaelle: 250000, frit: 1500000 });
    expect(dk.tvangsarv(20000000, 1, false, '2026-06-01').perBarn).toBe(1580000);
  });
  it('boafgift 15 % au-delà du bundfradrag (392 300 kr en 2026, 403 700 kr en 2027)', () => {
    expect(dk.boafgift(1000000, '2026-06-01').afgift).toBeCloseTo(91155, 6);
    expect(dk.boafgift(1000000, '2027-01-01').afgift).toBeCloseTo(89445, 6);
    expect(dk.boafgift(300000, '2026-06-01').afgift).toBe(0);
  });
  it('skifte', () => {
    expect(dk.skifteafgift(1000000)).toBe(1500); expect(dk.skifteafgift(2000000)).toBe(10500);
    expect(dk.skifteform({ netto: 40000, aegtefaelle: false, faellesBoern: false, saerBoern: false, egen: 0, jour: '2026-06-01' })).toBe('boudlaeg');
    expect(dk.skifteform({ netto: 500000, aegtefaelle: true, faellesBoern: true, saerBoern: false, egen: 300000, jour: '2026-06-01' })).toBe('aegtefaelleudlaeg');
    expect(dk.skifteform({ netto: 2000000, aegtefaelle: true, faellesBoern: true, saerBoern: false, egen: 1000000, jour: '2026-06-01' })).toBe('uskiftet');
    expect(dk.skifteform({ netto: 2000000, aegtefaelle: true, faellesBoern: true, saerBoern: true, egen: 1000000, jour: '2026-06-01' })).toBe('privat');
    expect(dk.doedsboFrister('2026-01-31')).toEqual({ skaeringsdag: '2027-01-31', boopgoerelse: '2027-04-30', formueoversigt: '2026-07-31' });
  });
  it('skilsmisse : gebyr 875 kr en 2026, 915 kr en 2027 ; 6 mois de séparation sans accord', () => {
    expect(dk.skilsmisse('2026-03-01', true, false)).toEqual({ tidligst: '2026-03-01', gebyr: 875 });
    expect(dk.skilsmisse('2027-03-01', false, true)).toEqual({ tidligst: '2027-09-01', gebyr: 3215 });
  });
  it('ligedeling', () => { expect(dk.ligedeling({ formue: 1000000, gaeld: 0, saereje: 200000 }, { formue: 0, gaeld: 0, saereje: 0 })).toEqual({ a: 600000, b: 400000, aBetalerB: 400000 }); });
});
describe('fi', () => {
  it('perintö : enfants à parts égales, lakiosa la moitié ; conjoint seul sans enfant', () => {
    expect(fi.perinto({ jaamisto: 200000, puoliso: true, lapset: 2 })).toEqual({ puoliso: 0, perLapsi: 100000, lakiosa: 50000, vapaa: 100000, suku: 0 });
    expect(fi.perinto({ jaamisto: 200000, puoliso: true, lapset: 0 }).puoliso).toBe(200000);
  });
  it('perintövero 2026 : franchise 30 000 €, barèmes I et II, déductions', () => {
    expect(fi.perintovero(29999, 1).vero).toBe(0);
    expect(fi.perintovero(30000, 1).vero).toBe(100);
    expect(fi.perintovero(50000, 1).vero).toBe(1800);
    expect(fi.perintovero(100000, 1).vero).toBe(8000);
    expect(fi.perintovero(100000, 2).vero).toBe(18600);
    expect(fi.perintovero(1500000, 1).vero).toBe(244000);
    expect(fi.perintovero(100000, 1, { puoliso: true }).vero).toBe(0);
    expect(fi.perintovero(100000, 1, { alaikainen: true }).vero).toBe(800);
    // Décès d'avant le 1.1.2026 : ancien barème (seuil 20 000 €), loi 1349/2025.
    expect(fi.perintovero(100000, 1, {}, '2025-12-31').vero).toBe(8700);
    expect(fi.perintovero(25000, 1, {}, '2025-06-01').vero).toBeCloseTo(450, 6);
    expect(fi.perintovero(100000, 1, {}, '2026-06-01').vero).toBe(8000);
  });
  it('délais', () => {
    expect(fi.perunkirjoitus('2026-11-30')).toEqual({ viimeistaan: '2027-02-28', verolle: '2027-03-28' });
    expect(fi.avioero('2026-03-01', false)).toEqual({ aikaisintaan: '2026-09-01', viimeistaan: '2027-03-01', maksu: 355 });
    expect(fi.avioero('2024-03-01', false).maksu).toBeNull();
    expect(fi.avioero('2026-03-01', true)).toEqual({ aikaisintaan: '2026-03-01', viimeistaan: null, maksu: 240 });
  });
  it('ositus : tasinko', () => { expect(fi.ositus({ omaisuus: 300000, velat: 50000, vapaa: 0 }, { omaisuus: 50000, velat: 0, vapaa: 0 })).toMatchObject({ saastoA: 250000, saastoB: 50000, puolet: 150000, tasinkoAlleB: 100000 }); });
});
