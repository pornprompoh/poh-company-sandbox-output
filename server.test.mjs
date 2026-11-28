import test from 'node:test';
import assert from 'node:assert/strict';

test('API Health Check', async () => {
  const res = await fetch('http://127.0.0.1:4100/api/health');
  const data = await res.json();
  assert.strictEqual(data.ok, true);
});