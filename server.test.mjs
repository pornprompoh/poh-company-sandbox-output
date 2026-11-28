import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createAppServer } from './server.mjs';

test('Server Integration Tests', async (t) => {
  const server = createAppServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    await t.test('GET /api/health', async () => {
      const res = await fetch(`${baseUrl}/api/health`);
      assert.strictEqual(res.status, 200);
      const data = await res.json();
      assert.strictEqual(data.ok, true);
    });

    await t.test('GET /api/greeting', async () => {
      const res = await fetch(`${baseUrl}/api/greeting`);
      assert.strictEqual(res.status, 200);
      const data = await res.json();
      assert.strictEqual(data.message, 'Hi');
    });

    await t.test('GET /', async () => {
      const res = await fetch(`${baseUrl}/`);
      assert.strictEqual(res.status, 200);
      const text = await res.text();
      assert.ok(text.includes('<!DOCTYPE html>'));
    });
  } finally {
    server.close();
  }
});