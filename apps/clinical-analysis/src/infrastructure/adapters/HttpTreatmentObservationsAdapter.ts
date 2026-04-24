import {
  TreatmentObservation,
  TreatmentObservationsPort,
} from '../../application/ports/TreatmentObservationsPort';

interface ObservationPayload {
  patient_id: string;
  treatment_id: string;
  observed_at: string;
  vitals: {
    systolic_bp: number;
    diastolic_bp: number;
    heart_rate_bpm: number;
  };
  symptoms: string[];
  fluid_intake_ml: number;
}

/**
 * Adapter for the Treatment Observations source (`GET /observations`).
 * Translates the snake_case payload into the domain-friendly shape
 * declared by `TreatmentObservationsPort`.
 */
export class HttpTreatmentObservationsAdapter
  implements TreatmentObservationsPort
{
  constructor(private readonly baseUrl: string) {}

  async getByPatient(
    patientId: string,
    treatmentId?: string
  ): Promise<TreatmentObservation[]> {
    const url = new URL('/observations', this.baseUrl);
    url.searchParams.set('patientId', patientId);
    if (treatmentId) url.searchParams.set('treatmentId', treatmentId);

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(
        `[observations-api] request failed: ${response.status} ${response.statusText}`
      );
    }

    const payload = (await response.json()) as ObservationPayload[];
    return payload.map((raw) => ({
      patientId: raw.patient_id,
      treatmentId: raw.treatment_id,
      observedAt: new Date(raw.observed_at),
      vitals: {
        systolicBp: raw.vitals.systolic_bp,
        diastolicBp: raw.vitals.diastolic_bp,
        heartRateBpm: raw.vitals.heart_rate_bpm,
      },
      symptoms: raw.symptoms,
      fluidIntakeMl: raw.fluid_intake_ml,
    }));
  }
}
