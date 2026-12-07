export class DejaRelancee extends Error {
  constructor(public readonly idCandidature: number) {
    super(`La candidature ${idCandidature} a déjà été relancée aujourd'hui`);
    this.name = 'DejaRelancee';
  }
}

export class CandidatureIntrouvable extends Error {
  constructor(public readonly idCandidature: number) {
    super(`La candidature ${idCandidature} n'existe pas`);
    this.name = 'CandidatureIntrouvable';
  }
}
