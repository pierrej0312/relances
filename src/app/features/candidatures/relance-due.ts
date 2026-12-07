import { Candidature } from './candidature';
import { joursEntre } from '../../shared/jours-entre';

export const DELAI_RELANCE_JOURS = 7;
export const MAX_RELANCES = 2;

/** Indique si la candidature doit être relancée le jour donné (AAAA-MM-JJ). */
export function relanceDue(candidature: Candidature, aujourdHui: string): boolean {
  throw new Error('À implémenter (Mission 2)');
}
