import test from 'node:test';
import assert from 'node:assert/strict';
import { createAppServer } from './server.mjs';

let server;
let port;

test.before(async () => {
  server = createAppServer();
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  port = server.address().port;
});

test.after(async () => {
  await new Promise((r) => server.close(r));
});

test('API Health Check', async () => {
  const res = await fetch(`http://127.0.0.1:${port}/api/health`);
  assert.strictEqual(res.status, 200);
});

test('Serve Frontend', async () => {
  const res = await fetch(`http://127.0.0.1:${port}/`);
  assert.strictEqual(res.status, 200);
});

test('CRUD Lifecycle', async () => {
  const payload = { title: 'Lunch', amount: 150, category: 'Food' };
  const postRes = await fetch(`http://127.0.0.1:${port}/api/expenses`, { method: 'POST', body: JSON.stringify(payload) });
  assert.strictEqual(postRes.status, 201);
  const created = await postRes.json();
  
  const getRes = await fetch(`http://127.0.0.1:${port}/api/expenses`);
  const list = await getRes.json();
  assert.ok(list.some(e => e.id === created.id));

  const delRes = await fetch(`http://127.0.0.1:${port}/api/expenses/${created.id}`, { method: 'DELETE' });
  assert.strictEqual(delRes.status, 200);
});