import {
  LaboratoryResult,
  LaboratoryResultsPort,
} from '../../application/ports/LaboratoryResultsPort';

interface V1Payload {
  patient_ref: string;
  treatment_ref: string;
  sample_taken_at: string;
  reported_at: string;
  results: {
    glucose_mg_dl?: number;
    ketones_mmol_l?: number;
    crp_mg_l?: number;
    sodium_mmol_l?: number;
  };
}

/**
 * Adapter that consumes the v1 endpoint of the Laboratory Results source
 * (`GET /v1/laboratory-results`) and translates the snake_case payload into
 * the domain-friendly shape declared by `LaboratoryResultsPort`.
 *
 * When the source format changes (see Part 6 of the kata), you can either:
 *   - add a new adapter that consumes `/v2/laboratory-results`, or
 *   - swap the translation logic in this one.
 * The application/domain layer should not need to change.
 */
export class HttpLaboratoryResultsAdapter implements LaboratoryResultsPort {
  constructor(private readonly baseUrl: string) {}

  async getByPatient(
    patientId: string,
    treatmentId?: string
  ): Promise<LaboratoryResult[]> {
    const url = new URL('/v1/laboratory-results', this.baseUrl);
    url.searchParams.set('patientRef', patientId);
    if (treatmentId) url.searchParams.set('treatmentRef', treatmentId);

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(
        `[laboratory-api] request failed: ${response.status} ${response.statusText}`
      );
    }

    const payload = (await response.json()) as V1Payload[];
    return payload.map((raw) => ({
      patientId: raw.patient_ref,
      treatmentId: raw.treatment_ref,
      sampleTakenAt: new Date(raw.sample_taken_at),
      reportedAt: new Date(raw.reported_at),
      results: {
        glucoseMgDl: raw.results.glucose_mg_dl,
        ketonesMmolL: raw.results.ketones_mmol_l,
        crpMgL: raw.results.crp_mg_l,
        sodiumMmolL: raw.results.sodium_mmol_l,
      },
    }));
  }
}
