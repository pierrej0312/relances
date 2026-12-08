import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { Candidature } from './candidature';
import { CandidatureIntrouvable, DejaRelancee } from './erreurs';

@Injectable({ providedIn: 'root' })
export class CandidatureService {
  private readonly http = inject(HttpClient);

  lister(): Observable<Candidature[]> {
    return this.http.get<Candidature[]>('/api/candidatures');
  }

  relancer(id: number, date: string): Observable<void> {
    return this.http.post<void>(`/api/candidatures/${id}/relances`, { date }).pipe(
      catchError((erreur: HttpErrorResponse) => {
        if (erreur.status === 409) return throwError(() => new DejaRelancee(id));
        if (erreur.status === 404) return throwError(() => new CandidatureIntrouvable(id));
        return throwError(() => erreur);
      }),
    );
  }
}
