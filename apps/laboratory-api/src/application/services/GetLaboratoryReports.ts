import { LaboratoryReport } from '../../domain/LaboratoryReport';
import {
  LaboratoryReportQuery,
  LaboratoryReportRepository,
} from '../ports/LaboratoryReportRepository';

export class GetLaboratoryReports {
  constructor(private readonly repository: LaboratoryReportRepository) {}

  async execute(query: LaboratoryReportQuery): Promise<LaboratoryReport[]> {
    const reports = await this.repository.findBy(query);
    return [...reports].sort(
      (a, b) => a.reportedAt.getTime() - b.reportedAt.getTime()
    );
  }
}
