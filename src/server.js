import http from 'http';
import url from 'url';
import fs from 'fs';
import path from 'path';

const port = Number(process.env.PORT) || 4100;
const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  if (pathname === '/') {
    fs.readFile(path.join(__dirname, '..', 'public', 'index.html'), (err, data) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Internal Server Error');
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });
  } else if (pathname.startsWith('/api/')) {
    if (pathname === '/api/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ status: 'ok', timestamp: new Date().toISOString() }));
    } else if (pathname.startsWith('/api/todos')) {
      const method = req.method;
      const idMatch = pathname.match(//api/todos/([^/]+)/);
      const id = idMatch ? idMatch[1] : null;

      if (method === 'GET') {
        if (id) {
          // Handle GET /api/todos/:id
        } else {
          // Handle GET /api/todos
        }
      } else if (method === 'POST') {
        // Handle POST /api/todos
      } else if (method === 'PUT') {
        // Handle PUT /api/todos/:id
      } else if (method === 'DELETE') {
        // Handle DELETE /api/todos/:id
      }
    }
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Server running at http://127.0.0.1:${port}/`);
});