import { TreatmentObservation } from '../../domain/TreatmentObservation';

export function toResponse(observation: TreatmentObservation) {
  return {
    patient_id: observation.patientId,
    treatment_id: observation.treatmentId,
    observed_at: observation.observedAt.toISOString(),
    vitals: {
      systolic_bp: observation.vitals.systolicBp,
      diastolic_bp: observation.vitals.diastolicBp,
      heart_rate_bpm: observation.vitals.heartRateBpm,
    },
    symptoms: observation.symptoms,
    fluid_intake_ml: observation.fluidIntakeMl,
  };
}
