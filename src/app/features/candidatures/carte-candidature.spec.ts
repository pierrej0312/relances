import { TestBed } from '@angular/core/testing';
import { CANDIDATURES_EXEMPLE } from './candidature';
import { CarteCandidature } from './carte-candidature';

const [altimeuse, , sambrelec, logiwal] = CANDIDATURES_EXEMPLE;

async function creerCarte(candidature = altimeuse) {
  const fixture = TestBed.createComponent(CarteCandidature);
  fixture.componentRef.setInput('candidature', candidature);
  fixture.componentRef.setInput('aujourdHui', '2026-12-09');
  await fixture.whenStable();
  const element: HTMLElement = fixture.nativeElement;
  return { fixture, element, bouton: element.querySelector('button') as HTMLButtonElement };
}

describe('CarteCandidature', () => {
  it('5.1 affiche l\'entreprise, la ville et le poste', async () => {
    const { element } = await creerCarte();
    expect(element.querySelector('h3')?.textContent).toBe('Altimeuse');
    expect(element.querySelector('.lieu')?.textContent).toContain('Liège');
    expect(element.querySelector('.lieu')?.textContent).toContain('Développeur .NET junior');
  });

  it('5.2 affiche le statut de relance', async () => {
    const { element } = await creerCarte();
    expect(element.querySelector('.statut')?.textContent).toBe('Sans réponse depuis 14 jours');
  });

  it('5.3 désactive « Relancer » quand la relance n\'est pas due', async () => {
    expect((await creerCarte(sambrelec)).bouton.disabled).toBe(true);
    expect((await creerCarte(logiwal)).bouton.disabled).toBe(true);
  });

  it('5.4 émet l\'identifiant au clic quand la relance est due', async () => {
    const { fixture, bouton } = await creerCarte(altimeuse);
    const espion = vi.fn();
    fixture.componentInstance.relancer.subscribe(espion);

    bouton.click();

    expect(bouton.disabled).toBe(false);
    expect(espion).toHaveBeenCalledExactlyOnceWith(12);
  });

  it('5.5 (bonus) n\'émet rien si le bouton est désactivé', async () => {
    const { fixture, bouton } = await creerCarte(logiwal);
    const espion = vi.fn();
    fixture.componentInstance.relancer.subscribe(espion);

    bouton.click();

    expect(espion).not.toHaveBeenCalled();
  });
});
