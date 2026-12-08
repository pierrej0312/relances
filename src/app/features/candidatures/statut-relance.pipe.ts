import { Pipe, PipeTransform } from '@angular/core';
import { Candidature } from './candidature';
import { joursEntre } from '../../shared/jours-entre';
import { DELAI_RELANCE_JOURS } from './relance-due';

@Pipe({ name: 'statutRelance' })
export class StatutRelancePipe implements PipeTransform {
  transform(candidature: Candidature, aujourdHui: string): string {
    if (candidature.statut === 'refusee') return 'Refusée';
    if (candidature.statut === 'entretien') return 'Entretien obtenu';

    const jours = joursEntre(candidature.dernierContact, aujourdHui);
    if (jours === DELAI_RELANCE_JOURS) return 'À relancer aujourd\'hui';
    if (jours > DELAI_RELANCE_JOURS) return `Sans réponse depuis ${jours} jours`;

    const reste = DELAI_RELANCE_JOURS - jours;
    return reste === 1 ? 'Relance demain' : `Relance dans ${reste} jours`;
  }
}
