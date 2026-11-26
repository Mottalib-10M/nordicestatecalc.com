/** Barème daté : la dernière valeur en vigueur à la date donnée (AAAA-MM-JJ). */
export const enVigueur = <T extends { from: string }>(liste: T[], jour: string): T => {
  const ok = liste.filter((x) => x.from <= jour);
  return ok.length ? ok[ok.length - 1] : liste[0];
};
/** Date + n mois (même jour ; fin de mois si le jour n'existe pas), en AAAA-MM-JJ. */
export const plusMois = (iso: string, n: number): string => {
  const [y, m, d] = iso.split('-').map(Number);
  const fin = new Date(Date.UTC(y, m - 1 + n + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m - 1 + n, Math.min(d, fin))).toISOString().slice(0, 10);
};
export const plusJours = (iso: string, n: number): string => new Date(Date.parse(`${iso}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
/** Jusqu'à quand vaut le montant en vigueur à `jour` : la veille de la ligne suivante si elle est publiée, sinon la fin
 *  de sa période (`mois` depuis `from` : 12 pour un montant annuel). `perime` : la période est finie et le montant
 *  suivant n'est pas dans les paramètres ; l'écran doit alors le dire au lieu de présenter l'ancien montant comme courant. */
export const validite = (liste: Array<{ from: string; v: number }>, jour: string, mois = 12) => {
  const x = enVigueur(liste, jour), suivant = liste[liste.indexOf(x) + 1];
  const jusqua = plusJours(suivant ? suivant.from : plusMois(x.from, mois), -1);
  return { v: x.v, from: x.from, jusqua, suivant, perime: jour > jusqua };
};
