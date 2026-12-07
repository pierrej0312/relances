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

  it.todo('6.1 affiche une carte par candidature et le compteur du jour');
  it.todo('6.2 relance avec la date fournie par le provider');
  it.todo('6.3 (bonus) signale une relance déjà enregistrée');
});
