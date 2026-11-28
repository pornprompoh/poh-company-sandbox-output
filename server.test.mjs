import { createAppServer } from './server.mjs';
import { strict as assert } from 'node:assert/strict';
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));

async function testServer() {
  const server = createAppServer();
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;

  try {
    const healthResponse = await fetch(`http://127.0.0.1:${port}/api/health`);
    assert.strictEqual(healthResponse.status, 200);
    const healthData = await healthResponse.json();
    assert.deepStrictEqual(healthData, { ok: true });

    const indexResponse = await fetch(`http://127.0.0.1:${port}/`);
    assert.strictEqual(indexResponse.status, 200);
    assert.strictEqual(indexResponse.headers.get('Content-Type'), 'text/html');

    const cssResponse = await fetch(`http://127.0.0.1:${port}/styles.css`);
    assert.strictEqual(cssResponse.status, 200);
    assert.strictEqual(cssResponse.headers.get('Content-Type'), 'text/css');

    const jsResponse = await fetch(`http://127.0.0.1:${port}/app.js`);
    assert.strictEqual(jsResponse.status, 200);
    assert.strictEqual(jsResponse.headers.get('Content-Type'), 'application/javascript');
  } finally {
    server.close();
  }
}

testServer();
