import { Router } from 'express';
import { ObservationsController } from './observationsController';

export function buildRouter(controller: ObservationsController): Router {
  const router = Router();

  router.get('/health', (_req, res) => {
    res.json({ status: 'ok', service: 'observations-api' });
  });

  router.get('/observations', controller.list);

  return router;
}
