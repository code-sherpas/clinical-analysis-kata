import express from 'express';
import cors from 'cors';
import { GetLaboratoryReports } from './application/services/GetLaboratoryReports';
import { InMemoryLaboratoryReportRepository } from './infrastructure/persistence/InMemoryLaboratoryReportRepository';
import { seedLaboratoryReports } from './infrastructure/persistence/seed-data';
import { LaboratoryController } from './infrastructure/http/laboratoryController';
import { buildRouter } from './infrastructure/http/routes';

export function buildApp() {
  const repository = new InMemoryLaboratoryReportRepository(seedLaboratoryReports);
  const service = new GetLaboratoryReports(repository);
  const controller = new LaboratoryController(service);

  const app = express();
  app.use(cors());
  app.use(express.json());
  app.use(buildRouter(controller));
  return app;
}
