import { inputBinding, outputBinding } from '@angular/core';
import { render, screen } from '@testing-library/angular/zoneless';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';
import { CANDIDATURES_EXEMPLE } from './candidature';
import { CarteCandidature } from './carte-candidature';

const [altimeuse, , , logiwal] = CANDIDATURES_EXEMPLE;

describe('CarteCandidature (Testing Library)', () => {
  it.todo('7.1 affiche l\'entreprise');
  it.todo('7.2 désactive « Relancer » pour une candidature refusée');
  it.todo('7.3 émet l\'identifiant quand on clique sur « Relancer »');
  it.todo('7.4 (bonus) affiche le statut de relance');
});
