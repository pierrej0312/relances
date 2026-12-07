import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { App } from './app';
import { CandidatureService } from './features/candidatures/candidature.service';

describe('App', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [App],
      providers: [{ provide: CandidatureService, useValue: { lister: () => of([]) } }],
    });
  });

  it('affiche le titre de l\'application', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).querySelector('h1')?.textContent).toBe('Relances');
  });
});
