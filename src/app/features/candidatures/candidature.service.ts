import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Candidature } from './candidature';

@Injectable({ providedIn: 'root' })
export class CandidatureService {
  private readonly http = inject(HttpClient);

  /** GET /api/candidatures */
  lister(): Observable<Candidature[]> {
    throw new Error('À implémenter (Mission 4)');
  }

  /** POST /api/candidatures/{id}/relances avec le corps { date } ; 409 → DejaRelancee, 404 → CandidatureIntrouvable */
  relancer(id: number, date: string): Observable<void> {
    throw new Error('À implémenter (Mission 4)');
  }
}
