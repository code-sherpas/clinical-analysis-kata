/**
 * Port for reading treatment observations (vitals, symptoms, fluid intake).
 *
 * Shape is already translated to camelCase and Date instances so that the
 * domain layer never has to care about the external payload.
 */

export interface ObservationVitals {
  systolicBp: number;
  diastolicBp: number;
  heartRateBpm: number;
}

export interface TreatmentObservation {
  patientId: string;
  treatmentId: string;
  observedAt: Date;
  vitals: ObservationVitals;
  symptoms: string[];
  fluidIntakeMl: number;
}

export interface TreatmentObservationsPort {
  getByPatient(
    patientId: string,
    treatmentId?: string
  ): Promise<TreatmentObservation[]>;
}
