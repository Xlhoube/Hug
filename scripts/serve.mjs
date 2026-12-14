import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const port = Number(process.env.PORT) || 8765;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png'
};

const server = http.createServer((req, res) => {
  console.log(new Date().toISOString(), req.method, req.url);
  const urlPath = (req.url || '/').split('?')[0];
  let relPath = decodeURIComponent(urlPath);
  if (relPath === '/' || relPath === '/index.html') {
    const distFile = path.join(rootDir, 'dist', 'ugh-remake.html');
    relPath = fs.existsSync(distFile) ? '/dist/ugh-remake.html' : '/index.html';
  } else if (relPath.endsWith('/')) {
    relPath += 'index.html';
  }

  const safePath = path.normalize(path.join(rootDir, relPath));
  if (!safePath.startsWith(rootDir)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  fs.readFile(safePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    const ext = path.extname(safePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'no-store'
    });
    res.end(data);
  });
});

server.listen(port, '0.0.0.0', () => {
  console.log(`UGH! static server listening on http://0.0.0.0:${port}`);
});
