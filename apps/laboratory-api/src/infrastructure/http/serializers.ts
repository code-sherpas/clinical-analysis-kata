import { LaboratoryReport } from '../../domain/LaboratoryReport';

/** v1 — snake_case, ref-based payload (the original documented format). */
export function toV1(report: LaboratoryReport) {
  return {
    patient_ref: report.patientRef,
    treatment_ref: report.treatmentRef,
    sample_taken_at: report.sampleTakenAt.toISOString(),
    results: {
      glucose_mg_dl: report.results.glucoseMgDl,
      ketones_mmol_l: report.results.ketonesMmolL,
      crp_mg_l: report.results.crpMgL,
      sodium_mmol_l: report.results.sodiumMmolL,
    },
    reported_at: report.reportedAt.toISOString(),
  };
}

/**
 * v2 — camelCase, id-based payload with a biomarkers array.
 *
 * Notable divergences from v1 that matter for the kata:
 *   - `patient_ref` → `patientId`, `treatment_ref` → `treatmentId`
 *   - `sample_taken_at` → `sample.takenAt`
 *   - `reported_at` → `reportedAt`
 *   - Results are expressed as a list of biomarkers with a `unit`.
 *   - Glucose is reported in mg/L (i.e. value * 10 compared to v1 mg/dL).
 */
export function toV2(report: LaboratoryReport) {
  const biomarkers: Array<{ code: string; value: number; unit: string }> = [];

  if (report.results.glucoseMgDl !== undefined) {
    biomarkers.push({
      code: 'GLUCOSE',
      value: report.results.glucoseMgDl * 10,
      unit: 'mg/L',
    });
  }
  if (report.results.ketonesMmolL !== undefined) {
    biomarkers.push({
      code: 'KETONES',
      value: report.results.ketonesMmolL,
      unit: 'mmol/L',
    });
  }
  if (report.results.crpMgL !== undefined) {
    biomarkers.push({
      code: 'CRP',
      value: report.results.crpMgL,
      unit: 'mg/L',
    });
  }
  if (report.results.sodiumMmolL !== undefined) {
    biomarkers.push({
      code: 'SODIUM',
      value: report.results.sodiumMmolL,
      unit: 'mmol/L',
    });
  }

  return {
    patientId: report.patientRef,
    treatmentId: report.treatmentRef,
    sample: { takenAt: report.sampleTakenAt.toISOString() },
    biomarkers,
    reportedAt: report.reportedAt.toISOString(),
  };
}
