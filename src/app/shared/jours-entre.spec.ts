import { joursEntre } from './jours-entre';

describe('joursEntre', () => {
  it('compte les jours entre deux dates du même mois', () => {
    // Arrange
    const debut = '2026-12-02';
    const fin = '2026-12-09';

    // Act
    const resultat = joursEntre(debut, fin);

    // Assert
    expect(resultat).toBe(7);
  });

  it('traverse un changement de mois', () => {
    expect(joursEntre('2026-11-25', '2026-12-09')).toBe(14);
  });

  it('traverse un changement d\'année', () => {
    expect(joursEntre('2026-12-28', '2027-01-04')).toBe(7);
  });

  it('ne se laisse pas piéger par le passage à l\'heure d\'hiver', () => {
    expect(joursEntre('2026-10-20', '2026-10-27')).toBe(7);
  });

  it('renvoie un nombre négatif si la fin est avant le début', () => {
    expect(joursEntre('2026-12-15', '2026-12-09')).toBe(-6);
  });
});
