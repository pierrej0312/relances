import { TestBed } from '@angular/core/testing';
import { CANDIDATURES_EXEMPLE } from './candidature';
import { CarteCandidature } from './carte-candidature';

const [altimeuse, , sambrelec, logiwal] = CANDIDATURES_EXEMPLE;

describe('CarteCandidature', () => {
  it.todo('5.1 affiche l\'entreprise, la ville et le poste');
  it.todo('5.2 affiche le statut de relance');
  it.todo('5.3 désactive « Relancer » quand la relance n\'est pas due');
  it.todo('5.4 émet l\'identifiant au clic quand la relance est due');
  it.todo('5.5 (bonus) n\'émet rien si le bouton est désactivé');
});
