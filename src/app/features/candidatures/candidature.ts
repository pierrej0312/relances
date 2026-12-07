export type StatutCandidature = 'envoyee' | 'relancee' | 'refusee' | 'entretien';

export interface Candidature {
  id: number;
  entreprise: string;
  ville: string;
  poste: string;
  statut: StatutCandidature;
  /** Date du dernier contact, au format AAAA-MM-JJ. */
  dernierContact: string;
  nbRelances: number;
}

/** Données d'exemple. Entreprises inventées. */
export const CANDIDATURES_EXEMPLE: Candidature[] = [
  { id: 12, entreprise: 'Altimeuse', ville: 'Liège', poste: 'Développeur .NET junior', statut: 'envoyee', dernierContact: '2026-11-25', nbRelances: 0 },
  { id: 13, entreprise: 'Corvex Software', ville: 'Namur', poste: 'Développeur Angular', statut: 'envoyee', dernierContact: '2026-12-02', nbRelances: 0 },
  { id: 14, entreprise: 'Sambrelec Digital', ville: 'Charleroi', poste: 'Stage full stack .NET / Angular', statut: 'envoyee', dernierContact: '2026-12-06', nbRelances: 0 },
  { id: 15, entreprise: 'Logiwal', ville: 'Liège', poste: 'Développeur back-end C#', statut: 'refusee', dernierContact: '2026-11-20', nbRelances: 1 },
  { id: 16, entreprise: 'Datanam', ville: 'Namur', poste: 'Stage développeur web', statut: 'entretien', dernierContact: '2026-12-01', nbRelances: 0 },
];
