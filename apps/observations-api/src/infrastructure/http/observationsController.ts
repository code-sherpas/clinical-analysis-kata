import { Request, Response } from 'express';
import { GetTreatmentObservations } from '../../application/services/GetTreatmentObservations';
import { toResponse } from './serializers';

export class ObservationsController {
  constructor(private readonly getObservations: GetTreatmentObservations) {}

  list = async (req: Request, res: Response): Promise<void> => {
    const patientId = req.query.patientId as string | undefined;
    const treatmentId = req.query.treatmentId as string | undefined;

    if (!patientId) {
      res.status(400).json({ error: 'Missing required query param: patientId' });
      return;
    }

    const observations = await this.getObservations.execute({
      patientId,
      treatmentId,
    });
    res.json(observations.map(toResponse));
  };
}
