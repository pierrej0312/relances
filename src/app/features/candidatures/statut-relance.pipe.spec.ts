import { CANDIDATURES_EXEMPLE } from './candidature';
import { StatutRelancePipe } from './statut-relance.pipe';

describe('StatutRelancePipe', () => {
  const pipe = new StatutRelancePipe();
  const base = CANDIDATURES_EXEMPLE[0];

  it('3.1 annonce la relance dans 4 jours après 3 jours sans réponse', () => {
    expect(pipe.transform({ ...base, dernierContact: '2026-12-06' }, '2026-12-09')).toBe('Relance dans 4 jours');
  });

  it('3.2 annonce la relance du jour à 7 jours', () => {
    expect(pipe.transform({ ...base, dernierContact: '2026-12-02' }, '2026-12-09')).toBe('À relancer aujourd\'hui');
  });

  it('3.3 compte les jours sans réponse au-delà de 7 jours', () => {
    expect(pipe.transform({ ...base, dernierContact: '2026-11-25' }, '2026-12-09')).toBe('Sans réponse depuis 14 jours');
  });

  it('3.4 (bonus) écrit « demain » au singulier', () => {
    expect(pipe.transform({ ...base, dernierContact: '2026-12-03' }, '2026-12-09')).toBe('Relance demain');
  });

  it('3.5 (bonus) affiche les statuts définitifs', () => {
    expect(pipe.transform({ ...base, statut: 'refusee' }, '2026-12-09')).toBe('Refusée');
    expect(pipe.transform({ ...base, statut: 'entretien' }, '2026-12-09')).toBe('Entretien obtenu');
  });
});
