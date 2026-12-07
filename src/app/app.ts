import { Component } from '@angular/core';
import { TableauRelances } from './features/candidatures/tableau-relances';

@Component({
  selector: 'app-root',
  imports: [TableauRelances],
  template: `
    <header><h1>Relances</h1></header>
    <main><app-tableau-relances /></main>
  `,
})
export class App {}
