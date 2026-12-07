import { InjectionToken } from '@angular/core';

/**
 * Date du jour au format AAAA-MM-JJ.
 * Seul endroit de l'application qui lit l'horloge : les tests le remplacent par une date fixe.
 */
export const AUJOURDHUI = new InjectionToken<string>('AUJOURDHUI', {
  providedIn: 'root',
  factory: () => {
    const maintenant = new Date();
    const mois = String(maintenant.getMonth() + 1).padStart(2, '0');
    const jour = String(maintenant.getDate()).padStart(2, '0');
    return `${maintenant.getFullYear()}-${mois}-${jour}`;
  },
});
