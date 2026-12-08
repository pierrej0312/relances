import { Candidature } from './candidature';
import { relanceDue } from './relance-due';

const AUJOURDHUI = '2026-12-09';

function candidature(modifs: Partial<Candidature>): Candidature {
  return {
    id: 1, entreprise: 'Altimeuse', ville: 'Liège', poste: 'Développeur .NET junior',
    statut: 'envoyee', dernierContact: '2026-12-06', nbRelances: 0, ...modifs,
  };
}

describe('relanceDue', () => {
  it('2.1 ne relance pas une candidature envoyée il y a 3 jours', () => {
    const c = candidature({ dernierContact: '2026-12-06' });
    expect(relanceDue(c, AUJOURDHUI)).toBe(false);
  });

  it('2.2 relance une candidature envoyée il y a 14 jours', () => {
    const c = candidature({ dernierContact: '2026-11-25' });
    expect(relanceDue(c, AUJOURDHUI)).toBe(true);
  });

  it('2.3 relance à 7 jours exactement, pas à 6', () => {
    expect(relanceDue(candidature({ dernierContact: '2026-12-02' }), AUJOURDHUI)).toBe(true);
    expect(relanceDue(candidature({ dernierContact: '2026-12-03' }), AUJOURDHUI)).toBe(false);
  });

  it('2.4 ne relance jamais une candidature refusée', () => {
    const c = candidature({ statut: 'refusee', dernierContact: '2026-11-09' });
    expect(relanceDue(c, AUJOURDHUI)).toBe(false);
  });

  it('2.5 ne relance jamais quand un entretien est obtenu', () => {
    const c = candidature({ statut: 'entretien', dernierContact: '2026-11-25' });
    expect(relanceDue(c, AUJOURDHUI)).toBe(false);
  });

  it('2.6 refuse un dernier contact dans le futur', () => {
    const c = candidature({ dernierContact: '2026-12-15' });
    expect(() => relanceDue(c, AUJOURDHUI)).toThrow('futur');
  });

  it('2.7 (bonus) arrête après deux relances sans réponse', () => {
    const c = candidature({ statut: 'relancee', dernierContact: '2026-11-25', nbRelances: 2 });
    expect(relanceDue(c, AUJOURDHUI)).toBe(false);
  });

  it('2.8 (bonus) compte correctement à travers le changement d\'année', () => {
    const c = candidature({ dernierContact: '2026-12-28' });
    expect(relanceDue(c, '2027-01-04')).toBe(true);
  });
});
