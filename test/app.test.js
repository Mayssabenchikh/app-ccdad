const { test, before, after } = require('node:test');
const assert = require('node:assert');
const app = require('../app');

let server;
let base;

before(() => new Promise((resolve) => {
  server = app.listen(0, () => {
    base = `http://127.0.0.1:${server.address().port}`;
    resolve();
  });
}));

after(() => server.close());

test('GET / renvoie le nom de l application', async () => {
  const r = await fetch(`${base}/`);
  assert.strictEqual(r.status, 200);
  assert.strictEqual((await r.json()).app, 'ccdad');
});

test('GET /health repond 200', async () => {
  const r = await fetch(`${base}/health`);
  assert.strictEqual(r.status, 200);
});

test('GET /metrics expose le compteur', async () => {
  await fetch(`${base}/`);
  const r = await fetch(`${base}/metrics`);
  assert.match(await r.text(), /http_requests_total/);
});
