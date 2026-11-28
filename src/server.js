import http from 'http';
import fs from 'fs';
import path from 'path';
import { todoModel } from './models/todoModel.js';

const PORT = process.env.PORT || 4100;

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  
  if (url.pathname === '/api/health' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ status: 'ok', timestamp: new Date().toISOString() }));
  }

  if (url.pathname === '/api/todos' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(todoModel.getAll()));
  }

  if (url.pathname === '/api/todos' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      const { title } = JSON.parse(body);
      const todo = todoModel.add(title);
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(todo));
    });
    return;
  }

  if (url.pathname.startsWith('/api/todos/') && req.method === 'PATCH') {
    const id = url.pathname.split('/')[3];
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      const { completed } = JSON.parse(body);
      const todo = todoModel.update(id, completed);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(todo));
    });
    return;
  }

  if (url.pathname.startsWith('/api/todos/') && req.method === 'DELETE') {
    const id = url.pathname.split('/')[3];
    todoModel.delete(id);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true }));
    return;
  }

  res.writeHead(404);
  res.end();
});

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));