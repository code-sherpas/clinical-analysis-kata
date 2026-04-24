import { buildApp } from './server';

const { app, config } = buildApp();

app.listen(config.port, () => {
  // eslint-disable-next-line no-console
  console.log(`[clinical-analysis] listening on :${config.port}`);
  // eslint-disable-next-line no-console
  console.log(`  laboratory-api   → ${config.laboratoryApiUrl}`);
  // eslint-disable-next-line no-console
  console.log(`  observations-api → ${config.observationsApiUrl}`);
});
