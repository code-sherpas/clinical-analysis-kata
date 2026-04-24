/**
 * Port (application-side interface) for reading laboratory results.
 *
 * The domain/application layer depends on THIS interface, never on HTTP or
 * on a specific format returned by an upstream system. Adapters in the
 * infrastructure layer are responsible for mapping the external payloads
 * into these domain-friendly shapes.
 */

export interface LaboratoryResultValues {
  glucoseMgDl?: number;
  ketonesMmolL?: number;
  crpMgL?: number;
  sodiumMmolL?: number;
}

export interface LaboratoryResult {
  patientId: string;
  treatmentId: string;
  sampleTakenAt: Date;
  reportedAt: Date;
  results: LaboratoryResultValues;
}

export interface LaboratoryResultsPort {
  getByPatient(
    patientId: string,
    treatmentId?: string
  ): Promise<LaboratoryResult[]>;
}
