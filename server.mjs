import { createServer } from 'http';
import { readFile } from 'fs/promises';
import { join, extname } from 'path';

const PORT = 4100;
const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript'
};

export const createAppServer = () => {
  return createServer(async (req, res) => {
    const url = req.url === '/' ? '/index.html' : req.url;
    const filePath = join(process.cwd(), 'public', url);
    try {
      const data = await readFile(filePath);
      res.writeHead(200, { 'Content-Type': MIME_TYPES[extname(filePath)] || 'text/plain' });
      res.end(data);
    } catch (err) {
      res.writeHead(404);
      res.end('Not Found');
    }
  });
};

if (process.env.NODE_ENV !== 'test') {
  createAppServer().listen(PORT, () => console.log(`Server running at http://127.0.0.1:${PORT}`));
}