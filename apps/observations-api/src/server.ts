import express from 'express';
import cors from 'cors';
import { GetTreatmentObservations } from './application/services/GetTreatmentObservations';
import { InMemoryTreatmentObservationRepository } from './infrastructure/persistence/InMemoryTreatmentObservationRepository';
import { seedTreatmentObservations } from './infrastructure/persistence/seed-data';
import { ObservationsController } from './infrastructure/http/observationsController';
import { buildRouter } from './infrastructure/http/routes';

export function buildApp() {
  const repository = new InMemoryTreatmentObservationRepository(
    seedTreatmentObservations
  );
  const service = new GetTreatmentObservations(repository);
  const controller = new ObservationsController(service);

  const app = express();
  app.use(cors());
  app.use(express.json());
  app.use(buildRouter(controller));
  return app;
}
