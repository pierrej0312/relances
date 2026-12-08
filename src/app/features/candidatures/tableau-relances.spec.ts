import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import type { Mocked } from 'vitest';
import { AUJOURDHUI } from '../../core/aujourdhui.token';
import { CANDIDATURES_EXEMPLE } from './candidature';
import { CandidatureService } from './candidature.service';
import { DejaRelancee } from './erreurs';
import { TableauRelances } from './tableau-relances';

describe('TableauRelances', () => {
  let service: Mocked<Pick<CandidatureService, 'lister' | 'relancer'>>;

  async function creerTableau() {
    TestBed.configureTestingModule({
      providers: [
        { provide: CandidatureService, useValue: service },
        { provide: AUJOURDHUI, useValue: '2026-12-09' },
      ],
    });
    const fixture = TestBed.createComponent(TableauRelances);
    await fixture.whenStable();
    return { fixture, element: fixture.nativeElement as HTMLElement };
  }

  beforeEach(() => {
    service = {
      lister: vi.fn().mockReturnValue(of(CANDIDATURES_EXEMPLE)),
      relancer: vi.fn().mockReturnValue(of(undefined)),
    };
  });

  it('6.1 affiche une carte par candidature et le compteur du jour', async () => {
    const { element } = await creerTableau();
    expect(element.querySelectorAll('app-carte-candidature').length).toBe(5);
    expect(element.querySelector('.compteur')?.textContent).toBe('2 relances à faire aujourd\'hui');
  });

  it('6.2 relance avec la date fournie par le provider', async () => {
    const { element } = await creerTableau();
    const premierBouton = element.querySelector('button') as HTMLButtonElement;

    premierBouton.click();

    expect(service.relancer).toHaveBeenCalledWith(12, '2026-12-09');
  });

  it('6.3 (bonus) signale une relance déjà enregistrée', async () => {
    service.relancer.mockReturnValue(throwError(() => new DejaRelancee(12)));
    const { fixture, element } = await creerTableau();

    (element.querySelector('button') as HTMLButtonElement).click();
    await fixture.whenStable();

    expect(element.querySelector('.message')?.textContent).toBe('Relance déjà enregistrée aujourd\'hui');
  });
});
