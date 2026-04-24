export interface AppConfig {
  port: number;
  laboratoryApiUrl: string;
  observationsApiUrl: string;
  databaseUrl: string;
}

export function loadConfig(): AppConfig {
  return {
    port: Number(process.env.PORT ?? 3000),
    laboratoryApiUrl:
      process.env.LABORATORY_API_URL ?? 'http://localhost:3001',
    observationsApiUrl:
      process.env.OBSERVATIONS_API_URL ?? 'http://localhost:3002',
    databaseUrl:
      process.env.DATABASE_URL ??
      'postgresql://kata:kata@localhost:5432/clinical_analysis?schema=public',
  };
}
