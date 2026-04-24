import { LaboratoryReport } from '../../domain/LaboratoryReport';
import {
  LaboratoryReportQuery,
  LaboratoryReportRepository,
} from '../../application/ports/LaboratoryReportRepository';

export class InMemoryLaboratoryReportRepository
  implements LaboratoryReportRepository
{
  constructor(private readonly reports: LaboratoryReport[]) {}

  async findBy(query: LaboratoryReportQuery): Promise<LaboratoryReport[]> {
    return this.reports.filter((report) => {
      if (report.patientRef !== query.patientRef) return false;
      if (query.treatmentRef && report.treatmentRef !== query.treatmentRef)
        return false;
      return true;
    });
  }
}
