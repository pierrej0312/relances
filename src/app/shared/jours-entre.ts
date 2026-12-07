/**
 * Nombre de jours calendaires entre deux dates au format AAAA-MM-JJ.
 * Négatif si `fin` est avant `debut`.
 * Les dates sont converties en UTC pour éviter les surprises d'heure d'été.
 */
export function joursEntre(debut: string, fin: string): number {
  return (versUtc(fin) - versUtc(debut)) / 86_400_000;
}

function versUtc(date: string): number {
  const [annee, mois, jour] = date.split('-').map(Number);
  return Date.UTC(annee, mois - 1, jour);
}
