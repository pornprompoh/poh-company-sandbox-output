import test from 'node:test';
import assert from 'node:assert/strict';

import createAppServer from './server.mjs';

let server;

test.before(async () => {
  server = createAppServer();
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;
  globalThis.__TEST_PORT__ = port;
});

test.after(async () => {
  await new Promise((r) => server.close(r));
});

test('API Health Check', async () => {
  const port = globalThis.__TEST_PORT__;
  const res = await fetch(`http://127.0.0.1:${port}/api/health`);
  const data = await res.json();
  assert.strictEqual(data.ok, true);
});
