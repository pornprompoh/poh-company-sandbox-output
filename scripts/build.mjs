import { existsSync } from 'fs';
const files = ['index.html', 'style.css', 'server.mjs'];
const missing = files.filter(f => !existsSync(f));
if (missing.length > 0) {
  console.error('Missing files:', missing.join(', '));
  process.exit(1);
}
console.log('Build verification passed.');
process.exit(0);