import { Component, input, output } from '@angular/core';
import { Candidature } from './candidature';

@Component({
  selector: 'app-carte-candidature',
  imports: [],
  template: `
    <article class="carte">
      <!-- Mission 5 : entreprise (h3), ville et poste (.lieu), statut (.statut), bouton « Relancer » -->
    </article>
  `,
})
export class CarteCandidature {
  readonly candidature = input.required<Candidature>();
  readonly aujourdHui = input.required<string>();
  readonly relancer = output<number>();
}
