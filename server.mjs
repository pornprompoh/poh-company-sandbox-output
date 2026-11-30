import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const state = { decks: [{ id: 1, title: 'Sample Deck', cards: [{ front: 'Q1', back: 'A1' }] }] };

export function createAppServer() {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    if (url.pathname === '/api/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ ok: true }));
    }
    if (url.pathname === '/api/decks' && req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(state.decks));
    }
    if (url.pathname === '/' || url.pathname.match(/\.(js|css|html)$/)) {
      const filePath = path.join(__dirname, 'public', url.pathname === '/' ? 'index.html' : url.pathname);
      try {
        const content = await fs.readFile(filePath);
        const ext = path.extname(filePath);
        const mime = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css' };
        res.writeHead(200, { 'Content-Type': mime[ext] || 'text/plain' });
        return res.end(content);
      } catch { res.writeHead(404); return res.end('Not Found'); }
    }
    res.writeHead(404); res.end();
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT) || 4100;
  createAppServer().listen(port, '127.0.0.1', () => console.log(`Server running on http://127.0.0.1:${port}`));
}