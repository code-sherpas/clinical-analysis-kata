export type Symptom =
  | 'DIZZINESS'
  | 'FATIGUE'
  | 'NAUSEA'
  | 'HEADACHE'
  | 'WEAKNESS'
  | 'COLD_SENSATION';

export interface Vitals {
  systolicBp: number;
  diastolicBp: number;
  heartRateBpm: number;
}

/**
 * Domain entity representing a single clinical observation session for a patient.
 */
export class TreatmentObservation {
  constructor(
    public readonly patientId: string,
    public readonly treatmentId: string,
    public readonly observedAt: Date,
    public readonly vitals: Vitals,
    public readonly symptoms: Symptom[],
    public readonly fluidIntakeMl: number
  ) {}
}
