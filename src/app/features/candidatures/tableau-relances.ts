import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { AUJOURDHUI } from '../../core/aujourdhui.token';
import { CandidatureService } from './candidature.service';
import { CarteCandidature } from './carte-candidature';
import { DejaRelancee } from './erreurs';
import { relanceDue } from './relance-due';

@Component({
  selector: 'app-tableau-relances',
  imports: [CarteCandidature],
  template: `
    <h2>Mes candidatures</h2>
    <p class="compteur">{{ nbARelancer() }} relance{{ nbARelancer() > 1 ? 's' : '' }} à faire aujourd'hui</p>
    @if (message()) {
      <p class="message" role="status">{{ message() }}</p>
    }
    @for (candidature of candidatures(); track candidature.id) {
      <app-carte-candidature [candidature]="candidature" [aujourdHui]="aujourdHui" (relancer)="relancer($event)" />
    }
  `,
})
export class TableauRelances {
  private readonly service = inject(CandidatureService);
  protected readonly aujourdHui = inject(AUJOURDHUI);

  protected readonly candidatures = toSignal(this.service.lister(), { initialValue: [] });
  protected readonly nbARelancer = computed(
    () => this.candidatures().filter(c => relanceDue(c, this.aujourdHui)).length,
  );
  protected readonly message = signal('');

  relancer(id: number): void {
    this.service.relancer(id, this.aujourdHui).subscribe({
      next: () => this.message.set('Relance enregistrée'),
      error: erreur => {
        if (erreur instanceof DejaRelancee) this.message.set('Relance déjà enregistrée aujourd\'hui');
      },
    });
  }
}
