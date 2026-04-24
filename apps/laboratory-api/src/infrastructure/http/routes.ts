import { Router } from 'express';
import { LaboratoryController } from './laboratoryController';

export function buildRouter(controller: LaboratoryController): Router {
  const router = Router();

  router.get('/health', (_req, res) => {
    res.json({ status: 'ok', service: 'laboratory-api' });
  });

  router.get('/v1/laboratory-results', controller.v1);
  router.get('/v2/laboratory-results', controller.v2);

  return router;
}
