import { buildApp } from './server';

const port = Number(process.env.PORT ?? 3002);

buildApp().listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`[observations-api] listening on :${port}`);
});
