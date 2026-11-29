import { test, after } from 'node:test';
import assert from 'node:assert';
import { createAppServer } from './server.mjs';

const server = createAppServer();
let port;

await new Promise((resolve) => server.listen(0, '127.0.0.1', () => {
  port = server.address().port;
  resolve();
}));

after(() => server.close());

test('GET /api/health returns 200', async () => {
  const res = await fetch(`http://127.0.0.1:${port}/api/health`);
  assert.strictEqual(res.status, 200);
  const data = await res.json();
  assert.strictEqual(data.ok, true);
});

test('GET /api/greeting returns greeting data', async () => {
  const res = await fetch(`http://127.0.0.1:${port}/api/greeting`);
  assert.strictEqual(res.status, 200);
  const data = await res.json();
  assert.strictEqual(data.message, 'Hi');
});

test('GET / returns index.html', async () => {
  const res = await fetch(`http://127.0.0.1:${port}/`);
  assert.strictEqual(res.status, 200);
  const text = await res.text();
  assert.ok(text.includes('<!DOCTYPE html>'));
});