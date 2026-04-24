import { Router, Request, Response } from 'express';
import { LaboratoryResultsPort } from '../../application/ports/LaboratoryResultsPort';
import { TreatmentObservationsPort } from '../../application/ports/TreatmentObservationsPort';

interface Dependencies {
  laboratoryResults: LaboratoryResultsPort;
  treatmentObservations: TreatmentObservationsPort;
}

/**
 * Express router for the clinical-analysis app.
 *
 * `/health` is already wired. The clinical-analysis endpoints described in
 * the kata are intentionally left UN-implemented — that is your job:
 *
 *   GET /patients/:patientId/clinical-analysis/current
 *   GET /patients/:patientId/clinical-analysis/timeline
 *
 * The dependencies you likely need (ports to the two external sources) are
 * already available through the `deps` parameter. Feel free to restructure
 * this file (e.g. extract controllers, add more routers) as your design evolves.
 */
export function buildRouter(deps: Dependencies): Router {
  const router = Router();

  router.get('/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'clinical-analysis' });
  });

  router.get(
    '/patients/:patientId/clinical-analysis/current',
    async (_req: Request, res: Response) => {
      // TODO (Part 1 / Part 2): implement the current clinical analysis.
      // You have `deps.laboratoryResults` and `deps.treatmentObservations`
      // ready to use.
      res.status(501).json({ error: 'Not implemented yet' });
    }
  );

  router.get(
    '/patients/:patientId/clinical-analysis/timeline',
    async (_req: Request, res: Response) => {
      // TODO (Part 3): implement the patient timeline.
      res.status(501).json({ error: 'Not implemented yet' });
    }
  );

  return router;
}
