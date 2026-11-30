import { test } from 'node:test';
import { createAppServer } from './server.mjs';
import assert from 'node:assert/strict';

test('Server lifecycle and endpoints', async () => {
  const server = createAppServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    const health = await fetch(`${baseUrl}/api/health`);
    assert.strictEqual(health.status, 200);
    const healthData = await health.json();
    assert.strictEqual(healthData.ok, true);

    const root = await fetch(`${baseUrl}/`);
    assert.strictEqual(root.status, 200);
    const html = await root.text();
    assert.ok(html.includes('<!DOCTYPE html>'));
  } finally {
    server.close();
  }
});