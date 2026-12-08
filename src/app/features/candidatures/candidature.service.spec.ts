import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { CANDIDATURES_EXEMPLE } from './candidature';
import { CandidatureService } from './candidature.service';
import { CandidatureIntrouvable, DejaRelancee } from './erreurs';

describe('CandidatureService', () => {
  let service: CandidatureService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(CandidatureService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('4.1 liste les candidatures avec un GET', () => {
    let recu: unknown;
    service.lister().subscribe(liste => (recu = liste));

    const requete = http.expectOne('/api/candidatures');
    expect(requete.request.method).toBe('GET');
    requete.flush(CANDIDATURES_EXEMPLE);

    expect(recu).toEqual(CANDIDATURES_EXEMPLE);
  });

  it('4.2 enregistre une relance avec un POST et la date', () => {
    service.relancer(12, '2026-12-09').subscribe();

    const requete = http.expectOne('/api/candidatures/12/relances');
    expect(requete.request.method).toBe('POST');
    expect(requete.request.body).toEqual({ date: '2026-12-09' });
    requete.flush(null);
  });

  it('4.3 traduit une réponse 409 en DejaRelancee', () => {
    let erreur: unknown;
    service.relancer(12, '2026-12-09').subscribe({ error: e => (erreur = e) });

    http.expectOne('/api/candidatures/12/relances')
      .flush('Déjà relancée', { status: 409, statusText: 'Conflict' });

    expect(erreur).toBeInstanceOf(DejaRelancee);
  });

  it('4.4 (bonus) traduit une réponse 404 en CandidatureIntrouvable', () => {
    let erreur: unknown;
    service.relancer(99, '2026-12-09').subscribe({ error: e => (erreur = e) });

    http.expectOne('/api/candidatures/99/relances')
      .flush('Introuvable', { status: 404, statusText: 'Not Found' });

    expect(erreur).toBeInstanceOf(CandidatureIntrouvable);
  });
});
