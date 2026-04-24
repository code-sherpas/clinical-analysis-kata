import { buildApp } from './server';

const port = Number(process.env.PORT ?? 3001);

buildApp().listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`[laboratory-api] listening on :${port}`);
});
