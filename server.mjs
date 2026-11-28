import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, 'db_data.json');

async function readDb() {
  try { return JSON.parse(await fs.readFile(DB_PATH, 'utf-8')); } catch { return []; }
}

export function createAppServer() {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    
    if (url.pathname === '/api/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ ok: true }));
    }

    if (url.pathname === '/api/expenses' && req.method === 'GET') {
      const data = await readDb();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(data));
    }

    if (url.pathname === '/api/expenses' && req.method === 'POST') {
      let body = '';
      for await (const chunk of req) body += chunk;
      try {
        const { title, amount, category } = JSON.parse(body);
        if (!title || typeof amount !== 'number' || amount <= 0) throw new Error();
        const newExpense = { id: crypto.randomUUID(), title, amount, category, created_at: new Date().toISOString() };
        const data = await readDb();
        data.push(newExpense);
        await fs.writeFile(DB_PATH, JSON.stringify(data));
        res.writeHead(201, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify(newExpense));
      } catch { res.writeHead(400); return res.end(); }
    }

    if (url.pathname.startsWith('/api/expenses/') && req.method === 'DELETE') {
      const id = url.pathname.split('/').pop();
      let data = await readDb();
      const initialLength = data.length;
      data = data.filter(e => e.id !== id);
      if (data.length === initialLength) { res.writeHead(404); return res.end(); }
      await fs.writeFile(DB_PATH, JSON.stringify(data));
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ message: 'Expense deleted' }));
    }

    const target = url.pathname === '/' ? 'frontend/index.html' : path.join('frontend', url.pathname);
    try {
      const content = await fs.readFile(path.join(__dirname, target));
      const ext = path.extname(target);
      const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon' };
      res.writeHead(200, { 'Content-Type': mime[ext] || 'text/plain' });
      res.end(content);
    } catch { res.writeHead(404); res.end(); }
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const PORT = Number(process.env.PORT) || 4100;
  createAppServer().listen(PORT, '127.0.0.1', () => console.log(`Server running on port ${PORT}`));
}