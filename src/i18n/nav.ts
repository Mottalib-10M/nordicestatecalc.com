/**
 * Menu par situation (§17.9) : ≤ 7 entrées, ≤ 7 liens par rubrique. Langue locale : les pages de SON pays ; une rubrique
 * d'un seul lien devient un lien direct. Anglais : les pages des quatre pays, préfixées du pays.
 */
import { route, type Locale } from './routes';
import { PAGES, pageById, texte } from '../lib/guides';
import { PAYS, PAYS_LISTE, paysDeLangue, type Pays } from '../lib/pays';
import type { Rubrique } from '../lib/guide-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<Locale, Record<string, string>> = {
  en: { home: 'Home', method: 'Method and sources', about: 'About', widget: 'Embed a calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' },
  sv: { home: 'Start', method: 'Metod och källor', about: 'Om oss', contact: 'Kontakt', editorial: 'Redaktionella principer', privacy: 'Integritet', terms: 'Villkor och utgivare', cookies: 'Cookies' },
  nb: { home: 'Start', method: 'Metode og kilder', about: 'Om oss', contact: 'Kontakt', editorial: 'Redaksjonelle prinsipper', privacy: 'Personvern', terms: 'Vilkår og utgiver', cookies: 'Informasjonskapsler' },
  da: { home: 'Forside', method: 'Metode og kilder', about: 'Om os', contact: 'Kontakt', editorial: 'Redaktionelle principper', privacy: 'Privatliv', terms: 'Vilkår og udgiver', cookies: 'Cookies' },
  fi: { home: 'Etusivu', method: 'Laskentatapa ja lähteet', about: 'Tietoa meistä', contact: 'Yhteystiedot', editorial: 'Toimitusperiaatteet', privacy: 'Tietosuoja', terms: 'Käyttöehdot ja julkaisija', cookies: 'Evästeet' },
};
const RUBRIQUES: Record<Rubrique, Record<Locale, [string, string]>> = {
  deces: { en: ['After a death', 'Estate inventory, the estate, sharing out'], sv: ['Dödsfall', 'Bouppteckning, dödsbo och arvskifte'], nb: ['Dødsfall', 'Arv og uskifte'], da: ['Dødsfald', 'Dødsbo, skifte og uskiftet bo'], fi: ['Kuolema', 'Perunkirjoitus ja kuolinpesä'] },
  arv: { en: ['Inheritance and wills', 'Who inherits, forced shares, tax'], sv: ['Arv och testamente', 'Laglott, arvsskatt och gåva'], nb: ['Arv og testament', 'Pliktdel og arveavgift'], da: ['Arv og testamente', 'Tvangsarv og boafgift'], fi: ['Perintö ja testamentti', 'Lakiosa ja testamentti'] },
  par: { en: ['Couples and divorce', 'Property division, prenups, divorce'], sv: ['Par och skilsmässa', 'Bodelning, förord, samboavtal'], nb: ['Par og skilsmisse', 'Ektepakt og skilsmisse'], da: ['Par og skilsmisse', 'Ægtepagt og skilsmisse'], fi: ['Avioliitto ja ero', 'Avioehto, ositus ja avioero'] },
  fullmakt: { en: ['Power of attorney', 'If you can no longer decide'], sv: ['Framtidsfullmakt', 'Om du inte längre kan bestämma'], nb: ['Fremtidsfullmakt', 'Hvis du ikke lenger kan bestemme'], da: ['Fremtidsfuldmagt', 'Hvis du ikke længere kan bestemme'], fi: ['Valtakirja', 'Kuolinpesän valtakirja'] },
};
const ORDRE: Rubrique[] = ['deces', 'arv', 'par', 'fullmakt'];
/** Libellé d'une page : `nav` de son texte ; en anglais, préfixé du pays. */
export const label = (id: string, lang: Locale) => {
  if (CORE[lang][id]) return CORE[lang][id];
  const p = pageById(id); const x = p && texte(p, lang);
  if (!p || !x) return id;
  return lang === 'en' ? `${PAYS[p.pays].nomEn}: ${x.nav}` : x.nav;
};
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
const pagesDe = (lang: Locale, r: Rubrique) => PAGES.filter((p) => p.rubrique === r && (lang === 'en' || p.pays === paysDeLangue(lang)));
const SUB_PAYS: Record<Pays, string> = { se: 'Estate inventory, wills, divorce, cohabitants', no: 'Inheritance, undivided estate, divorce', dk: 'Estates, estate duty, wills, divorce', fi: 'Inheritance, estate inventory, divorce' };
/** Anglais : une rubrique par pays (le lecteur cherche d'abord le pays dont la loi s'applique), libellés sans préfixe. */
// Menu anglais : 7 liens au plus par pays (§17.9) ; ces pages restent listées sur l'accueil anglais et dans le pied de page.
const HORS_MENU_EN = ['se-dodsbo', 'se-arvsskatt', 'se-gavobrev', 'dk-uskiftet-bo', 'fi-valtakirja-kuolinpesa'];
export const parPays = (tout = false): Array<NavCategory & { sub: string; id: string }> =>
  PAYS_LISTE.map((p) => ({ id: PAYS[p].segmentEn, label: PAYS[p].nomEn, sub: SUB_PAYS[p], links: PAGES.filter((g) => g.pays === p && (tout || !HORS_MENU_EN.includes(g.id))).map((g) => ({ href: route(g.id, 'en'), label: g.en.nav })) })).filter((c) => c.links.length);
export const navCategories = (lang: Locale): Array<NavCategory & { sub: string; id?: string }> =>
  lang === 'en' ? parPays() : ORDRE.map((r) => ({ label: RUBRIQUES[r][lang][0], sub: RUBRIQUES[r][lang][1], links: pagesDe(lang, r).map((p) => link(p.id, lang)) })).filter((c) => c.links.length > 1);
export const navDirect = (lang: Locale): NavLink[] =>
  lang === 'en' ? [] : ORDRE.map((r) => pagesDe(lang, r)).filter((ps) => ps.length === 1).map(([p]) => ({ href: route(p.id, lang), label: RUBRIQUES[p.rubrique][lang][0] }));
const SITE: Record<Locale, string> = { en: 'The site', sv: 'Webbplatsen', nb: 'Nettstedet', da: 'Webstedet', fi: 'Sivusto' };
export const footerColumns = (lang: Locale): NavCategory[] => [
  ...(lang === 'en' ? parPays(true) : ORDRE.map((r) => ({ label: RUBRIQUES[r][lang][0], links: pagesDe(lang, r).map((p) => link(p.id, lang)) })).filter((c) => c.links.length)),
  { label: SITE[lang], links: ['home', 'method', 'about', 'contact', 'editorial', ...(lang === 'en' ? ['widget'] : []), 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) },
];
export const popularLinks = (_lang: Locale): NavLink[] => [];
