import { Candidature } from './candidature';
import { joursEntre } from '../../shared/jours-entre';

export const DELAI_RELANCE_JOURS = 7;
export const MAX_RELANCES = 2;

/** Indique si la candidature doit être relancée le jour donné (AAAA-MM-JJ). */
export function relanceDue(candidature: Candidature, aujourdHui: string): boolean {
  const jours = joursEntre(candidature.dernierContact, aujourdHui);
  if (jours < 0) {
    throw new Error('Le dernier contact ne peut pas être dans le futur');
  }
  if (candidature.statut === 'refusee' || candidature.statut === 'entretien') {
    return false;
  }
  if (candidature.nbRelances >= MAX_RELANCES) {
    return false;
  }
  return jours >= DELAI_RELANCE_JOURS;
}
