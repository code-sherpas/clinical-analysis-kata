import { Request, Response } from 'express';
import { GetLaboratoryReports } from '../../application/services/GetLaboratoryReports';
import { toV1, toV2 } from './serializers';

export class LaboratoryController {
  constructor(private readonly getReports: GetLaboratoryReports) {}

  v1 = async (req: Request, res: Response): Promise<void> => {
    const patientRef = req.query.patientRef as string | undefined;
    const treatmentRef = req.query.treatmentRef as string | undefined;

    if (!patientRef) {
      res.status(400).json({ error: 'Missing required query param: patientRef' });
      return;
    }

    const reports = await this.getReports.execute({ patientRef, treatmentRef });
    res.json(reports.map(toV1));
  };

  v2 = async (req: Request, res: Response): Promise<void> => {
    const patientId = req.query.patientId as string | undefined;
    const treatmentId = req.query.treatmentId as string | undefined;

    if (!patientId) {
      res.status(400).json({ error: 'Missing required query param: patientId' });
      return;
    }

    const reports = await this.getReports.execute({
      patientRef: patientId,
      treatmentRef: treatmentId,
    });
    res.json(reports.map(toV2));
  };
}
