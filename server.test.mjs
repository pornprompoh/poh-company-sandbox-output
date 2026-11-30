import { test } from 'node:test';
import { createAppServer } from './server.mjs';
import assert from 'node:assert/strict';

test('API and Static Server', async () => {
  const server = createAppServer();
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;
  try {
    const health = await fetch(`http://127.0.0.1:${port}/api/health`);
    assert.strictEqual(health.status, 200);
    const decks = await fetch(`http://127.0.0.1:${port}/api/decks`);
    assert.strictEqual(decks.status, 200);
    const index = await fetch(`http://127.0.0.1:${port}/`);
    assert.strictEqual(index.status, 200);
  } finally {
    server.close();
  }
});