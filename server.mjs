import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';
import path from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT) || 4100;

function createAppServer() {
  const server = createServer((req, res) => {
    if (req.url === '/api/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true }));
    } else if (req.url === '/' || req.url === '/index.html') {
      const filePath = join(__dirname, 'public', 'index.html');
      const fileContent = readFileSync(filePath, 'utf-8');
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(fileContent);
    } else if (req.url.endsWith('.css')) {
      const filePath = join(__dirname, 'public', req.url);
      const fileContent = readFileSync(filePath, 'utf-8');
      res.writeHead(200, { 'Content-Type': 'text/css' });
      res.end(fileContent);
    } else if (req.url.endsWith('.js')) {
      const filePath = join(__dirname, 'public', req.url);
      const fileContent = readFileSync(filePath, 'utf-8');
      res.writeHead(200, { 'Content-Type': 'application/javascript' });
      res.end(fileContent);
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not Found');
    }
  });

  return server;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const server = createAppServer();
  server.listen(port, '127.0.0.1', () => {
    console.log(`Server running at http://127.0.0.1:${port}/`);
  });
}

export { createAppServer };