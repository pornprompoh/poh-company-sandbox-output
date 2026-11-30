import { test } from 'node:test';
import { createAppServer } from './server.mjs';
import assert from 'node:assert/strict';

test('API Lifecycle', async () => {
  const server = createAppServer();
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;
  const baseUrl = `http://127.0.0.1:${port}`;
  try {
    const h = await fetch(`${baseUrl}/api/health`);
    assert.strictEqual(h.status, 200);
    const s = await fetch(`${baseUrl}/api/summary`);
    assert.strictEqual(s.status, 200);
    const p = await fetch(`${baseUrl}/api/transactions`, { method: 'POST', body: JSON.stringify({ title: 'Test', amount: 10, type: 'income', category: 'Other' }), headers: {'Content-Type': 'application/json'} });
    assert.strictEqual(p.status, 201);
  } finally { server.close(); }
});