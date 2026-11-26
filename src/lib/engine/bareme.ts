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
