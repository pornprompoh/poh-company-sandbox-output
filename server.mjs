import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

let todos = [];

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === '/api/health' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ status: 'ok', timestamp: new Date().toISOString() }));
  }

  if (url.pathname === '/api/todos') {
    if (req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(todos));
    }
    if (req.method === 'POST') {
      let body = '';
      req.on('data', chunk => body += chunk);
      req.on('end', () => {
        const { text } = JSON.parse(body);
        const todo = { id: Date.now().toString(), text, completed: false, createdAt: new Date().toISOString() };
        todos.push(todo);
        res.writeHead(201, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(todo));
      });
      return;
    }
  }

  if (url.pathname.startsWith('/api/todos/') && (req.method === 'PATCH' || req.method === 'DELETE')) {
    const id = url.pathname.split('/')[3];
    if (req.method === 'DELETE') {
      todos = todos.filter(t => t.id !== id);
      res.writeHead(200); return res.end();
    }
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      const { completed } = JSON.parse(body);
      const todo = todos.find(t => t.id === id);
      if (todo) todo.completed = completed;
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(todo));
    });
    return;
  }

  const filePath = url.pathname === '/' ? './public/index.html' : path.join('./public', url.pathname);
  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404); res.end('Not Found'); } 
    else { res.writeHead(200); res.end(data); }
  });
});

server.listen(Number(process.env.PORT) || 4100, '127.0.0.1');