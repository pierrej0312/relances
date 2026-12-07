import { Candidature } from './candidature';
import { relanceDue } from './relance-due';

const AUJOURDHUI = '2026-12-09';

/** Fabrique : une candidature valide, dont on ne change que ce qui compte pour le test. */
function candidature(modifs: Partial<Candidature>): Candidature {
  return {
    id: 1, entreprise: 'Altimeuse', ville: 'Liège', poste: 'Développeur .NET junior',
    statut: 'envoyee', dernierContact: '2026-12-06', nbRelances: 0, ...modifs,
  };
}

describe('relanceDue', () => {
  // Mission 2 : remplacez chaque it.todo par un vrai test, un à la fois (rouge, vert, refactor).
  it.todo('2.1 ne relance pas une candidature envoyée il y a 3 jours');
  it.todo('2.2 relance une candidature envoyée il y a 14 jours');
  it.todo('2.3 relance à 7 jours exactement, pas à 6');
  it.todo('2.4 ne relance jamais une candidature refusée');
  it.todo('2.5 ne relance jamais quand un entretien est obtenu');
  it.todo('2.6 refuse un dernier contact dans le futur');
  it.todo('2.7 (bonus) arrête après deux relances sans réponse');
  it.todo('2.8 (bonus) compte correctement à travers le changement d\'année');
});
