import { test } from 'node:test';
import assert from 'node:assert';
import { createAppServer } from './server.mjs';

test('server should be creatable', () => {
  const server = createAppServer();
  assert.ok(server, 'Server instance created');
});