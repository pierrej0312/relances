import { inputBinding, outputBinding } from '@angular/core';
import { render, screen } from '@testing-library/angular/zoneless';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';
import { CANDIDATURES_EXEMPLE } from './candidature';
import { CarteCandidature } from './carte-candidature';

const [altimeuse, , , logiwal] = CANDIDATURES_EXEMPLE;

describe('CarteCandidature (Testing Library)', () => {
  it('7.1 affiche l\'entreprise', async () => {
    await render(CarteCandidature, {
      bindings: [inputBinding('candidature', () => altimeuse), inputBinding('aujourdHui', () => '2026-12-09')],
    });
    expect(screen.getByRole('heading', { name: 'Altimeuse' })).toBeInTheDocument();
  });

  it('7.2 désactive « Relancer » pour une candidature refusée', async () => {
    await render(CarteCandidature, {
      bindings: [inputBinding('candidature', () => logiwal), inputBinding('aujourdHui', () => '2026-12-09')],
    });
    expect(screen.getByRole('button', { name: 'Relancer' })).toBeDisabled();
  });

  it('7.3 émet l\'identifiant quand on clique sur « Relancer »', async () => {
    const user = userEvent.setup();
    const espion = vi.fn();
    await render(CarteCandidature, {
      bindings: [
        inputBinding('candidature', () => altimeuse),
        inputBinding('aujourdHui', () => '2026-12-09'),
        outputBinding('relancer', espion),
      ],
    });

    await user.click(screen.getByRole('button', { name: 'Relancer' }));

    expect(espion).toHaveBeenCalledExactlyOnceWith(12);
  });

  it('7.4 (bonus) affiche le statut de relance', async () => {
    await render(CarteCandidature, {
      bindings: [inputBinding('candidature', () => altimeuse), inputBinding('aujourdHui', () => '2026-12-09')],
    });
    expect(screen.getByText('Sans réponse depuis 14 jours')).toBeInTheDocument();
  });
});
