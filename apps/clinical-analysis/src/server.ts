import express from 'express';
import cors from 'cors';
import { loadConfig } from './infrastructure/config/env';
import { HttpLaboratoryResultsAdapter } from './infrastructure/adapters/HttpLaboratoryResultsAdapter';
import { HttpTreatmentObservationsAdapter } from './infrastructure/adapters/HttpTreatmentObservationsAdapter';
import { buildRouter } from './infrastructure/http/routes';

/**
 * Composition root — where the dependency graph is built.
 *
 * If you introduce new ports / adapters / use cases, wire them here and
 * pass them into `buildRouter` (or into a domain service of your own).
 */
export function buildApp() {
  const config = loadConfig();

  const laboratoryResults = new HttpLaboratoryResultsAdapter(
    config.laboratoryApiUrl
  );
  const treatmentObservations = new HttpTreatmentObservationsAdapter(
    config.observationsApiUrl
  );

  const app = express();
  app.use(cors());
  app.use(express.json());
  app.use(buildRouter({ laboratoryResults, treatmentObservations }));
  return { app, config };
}
