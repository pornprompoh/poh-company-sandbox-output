import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';

const PORT = Number(process.env.PORT) || 4100;
const DB_PATH = './db_data.json';

async function readDb() {
  try { return JSON.parse(await fs.readFile(DB_PATH, 'utf-8')); } catch { return []; }
}

const server = http.createServer(async (req, res) => {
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
    const { title, amount, category } = JSON.parse(body);
    if (!title || amount <= 0) { res.writeHead(400); return res.end(); }
    const newExpense = { id: crypto.randomUUID(), title, amount, category, created_at: new Date().toISOString() };
    const data = await readDb();
    data.push(newExpense);
    await fs.writeFile(DB_PATH, JSON.stringify(data));
    res.writeHead(201, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(newExpense));
  }

  if (url.pathname.startsWith('/api/expenses/') && req.method === 'DELETE') {
    const id = url.pathname.split('/').pop();
    let data = await readDb();
    data = data.filter(e => e.id !== id);
    await fs.writeFile(DB_PATH, JSON.stringify(data));
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ message: 'Expense deleted' }));
  }

  const filePath = url.pathname === '/' ? './index.html' : path.join('.', url.pathname);
  try {
    const content = await fs.readFile(filePath);
    const ext = path.extname(filePath);
    const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
    res.writeHead(200, { 'Content-Type': mime[ext] || 'text/plain' });
    res.end(content);
  } catch { res.writeHead(404); res.end(); }
});

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  server.listen(PORT, '127.0.0.1', () => console.log(`Server running on port ${PORT}`));
}