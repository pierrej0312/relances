import { Component, computed, input, output } from '@angular/core';
import { Candidature } from './candidature';
import { relanceDue } from './relance-due';
import { StatutRelancePipe } from './statut-relance.pipe';

@Component({
  selector: 'app-carte-candidature',
  imports: [StatutRelancePipe],
  template: `
    <article class="carte">
      <h3>{{ candidature().entreprise }}</h3>
      <p class="lieu">{{ candidature().ville }} · {{ candidature().poste }}</p>
      <p class="statut">{{ candidature() | statutRelance: aujourdHui() }}</p>
      <button type="button" [disabled]="!aRelancer()" (click)="relancer.emit(candidature().id)">Relancer</button>
    </article>
  `,
})
export class CarteCandidature {
  readonly candidature = input.required<Candidature>();
  readonly aujourdHui = input.required<string>();
  readonly relancer = output<number>();

  protected readonly aRelancer = computed(() => relanceDue(this.candidature(), this.aujourdHui()));
}
