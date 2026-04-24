export interface LaboratoryReportResults {
  glucoseMgDl?: number;
  ketonesMmolL?: number;
  crpMgL?: number;
  sodiumMmolL?: number;
}

/**
 * Domain entity representing a lab report for a sample taken at a given time.
 * Multiple reports can exist for the same (patientRef, treatmentRef, sampleTakenAt)
 * when the laboratory issues corrections — they differ by `reportedAt`.
 */
export class LaboratoryReport {
  constructor(
    public readonly patientRef: string,
    public readonly treatmentRef: string,
    public readonly sampleTakenAt: Date,
    public readonly reportedAt: Date,
    public readonly results: LaboratoryReportResults
  ) {}
}
