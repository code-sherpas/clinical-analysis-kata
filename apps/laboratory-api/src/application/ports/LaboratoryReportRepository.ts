import { LaboratoryReport } from '../../domain/LaboratoryReport';

export interface LaboratoryReportQuery {
  patientRef: string;
  treatmentRef?: string;
}

export interface LaboratoryReportRepository {
  findBy(query: LaboratoryReportQuery): Promise<LaboratoryReport[]>;
}
