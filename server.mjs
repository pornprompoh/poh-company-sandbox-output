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

    let urlPath = req.url === '/' ? 'index.html' : req.url.replace(/^\//, '');
    let filePath = path.join(__dirname, 'public', urlPath);
    try {
      const stats = await fs.stat(filePath);
      if (stats.isFile()) {
        const ext = path.extname(filePath);
        const mime = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css' };
        res.writeHead(200, { 'Content-Type': mime[ext] || 'text/plain' });
        return res.end(await fs.readFile(filePath));
      }
    } catch (e) {
      res.writeHead(404);
      res.end('Not Found');
    }
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT) || 4100;
  createAppServer().listen(port, '127.0.0.1', () => console.log(`Server running at http://127.0.0.1:${port}`));
}