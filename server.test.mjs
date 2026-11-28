import test from 'node:test';
import assert from 'node:assert/strict';
import { createAppServer } from './server.mjs';

let server;

test.before(async () => {
  server = createAppServer();
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
});

test.after(async () => {
  await new Promise((r) => server.close(r));
});

test('API Health Check', async () => {
  const port = server.address().port;
  const res = await fetch(`http://127.0.0.1:${port}/api/health`);
  assert.strictEqual(res.status, 200);
  const data = await res.json();
  assert.strictEqual(data.ok, true);
});

test('Serve Frontend', async () => {
  const port = server.address().port;
  const res = await fetch(`http://127.0.0.1:${port}/`);
  assert.strictEqual(res.status, 200);
});