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

  it.todo('4.1 liste les candidatures avec un GET');
  it.todo('4.2 enregistre une relance avec un POST et la date');
  it.todo('4.3 traduit une réponse 409 en DejaRelancee');
  it.todo('4.4 (bonus) traduit une réponse 404 en CandidatureIntrouvable');
});
