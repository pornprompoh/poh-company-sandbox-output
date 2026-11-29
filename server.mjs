import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function createAppServer() {
  return http.createServer(async (req, res) => {
    if (req.url === '/api/health' && req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ ok: true }));
    }

    let filePath = req.url === '/' ? 'index.html' : req.url.slice(1);
    const safePath = path.normalize(path.join(__dirname, filePath));
if (filePath === 'index.js') { safePath = path.join(__dirname, 'index.js'); }
    
    if (!safePath.startsWith(__dirname)) {
      res.writeHead(403); return res.end('Forbidden');
    }

    try {
      const content = await fs.readFile(safePath);
      const ext = path.extname(safePath);
      const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript', '.mjs': 'application/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon' };
      res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
      res.end(content);
    } catch (e) {
      res.writeHead(404); res.end('Not Found');
    }
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT) || 4100;
  createAppServer().listen(port, '127.0.0.1', () => console.log(`Server running on http://127.0.0.1:${port}`));
}