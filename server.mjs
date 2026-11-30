import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
let transactions = [{ id: '1', title: 'Salary', amount: 5000, type: 'income', category: 'Salary' }, { id: '2', title: 'Rent', amount: 1200, type: 'expense', category: 'Bills' }];

export function createAppServer() {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    if (req.method === 'GET' && url.pathname === '/api/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ ok: true }));
    }
    if (req.method === 'GET' && url.pathname === '/api/summary') {
      const income = transactions.filter(t => t.type === 'income').reduce((a, b) => a + b.amount, 0);
      const expense = transactions.filter(t => t.type === 'expense').reduce((a, b) => a + b.amount, 0);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ totalIncome: income, totalExpense: expense, netBalance: income - expense, count: transactions.length }));
    }
    if (req.method === 'GET' && url.pathname === '/api/transactions') {
      const type = url.searchParams.get('type');
      const data = type ? transactions.filter(t => t.type === type) : transactions;
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(data));
    }
    if (req.method === 'POST' && url.pathname === '/api/transactions') {
      let body = '';
      for await (const chunk of req) body += chunk;
      try {
        const { title, amount, type, category } = JSON.parse(body);
        if (!title || amount <= 0 || !['income', 'expense'].includes(type)) throw new Error();
        const tx = { id: Date.now().toString(), title, amount, type, category };
        transactions.push(tx);
        res.writeHead(201, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify(tx));
      } catch { res.writeHead(400); return res.end(); }
    }
    if (req.method === 'DELETE' && url.pathname.startsWith('/api/transactions/')) {
      const id = url.pathname.split('/').pop();
      const idx = transactions.findIndex(t => t.id === id);
      if (idx === -1) { res.writeHead(404); return res.end(); }
      transactions.splice(idx, 1);
      res.writeHead(200); return res.end();
    }
    const filePath = url.pathname === '/' ? 'public/index.html' : path.join('public', url.pathname);
    try {
      const content = await fs.readFile(path.join(__dirname, filePath));
      const ext = path.extname(filePath);
      const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript' }[ext] || 'text/plain';
      res.writeHead(200, { 'Content-Type': mime });
      res.end(content);
    } catch { res.writeHead(404); res.end(); }
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT) || 4100;
  createAppServer().listen(port, '127.0.0.1', () => console.log(`Server running on http://127.0.0.1:${port}`));
}