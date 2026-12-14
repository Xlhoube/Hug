import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const port = Number(process.env.PORT) || 8765;
const host = process.env.HOST || '127.0.0.1';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.mp4': 'video/mp4'
};

function isBlockedPath(relPath, safePath) {
  const normalized = relPath.replace(/\\/g, '/').toLowerCase();
  const base = path.basename(safePath).toLowerCase();
  if (
    normalized.startsWith('/.git') ||
    normalized.startsWith('/android') ||
    normalized.startsWith('/scripts') ||
    normalized.includes('/.env') ||
    base.startsWith('.env') ||
    base.endsWith('.keystore') ||
    base.endsWith('.jks') ||
    base === 'package.json' ||
    base === 'package-lock.json'
  ) {
    return true;
  }
  return false;
}

const server = http.createServer((req, res) => {
  console.log(new Date().toISOString(), req.method, req.url);
  const urlPath = (req.url || '/').split('?')[0];
  let relPath;
  try {
    relPath = decodeURIComponent(urlPath);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad Request');
    return;
  }

  if (relPath === '/' || relPath === '/index.html') {
    const distFile = path.join(rootDir, 'dist', 'ugh-remake.html');
    relPath = fs.existsSync(distFile) ? '/dist/ugh-remake.html' : '/index.html';
  } else if (relPath.endsWith('/')) {
    relPath += 'index.html';
  } else if (
    (relPath === '/bros99-intro.mp4' || relPath === '/ugh-intro.mp4' || relPath === '/icon-512.png') &&
    !fs.existsSync(path.join(rootDir, relPath.slice(1)))
  ) {
    relPath = '/public' + relPath;
  }

  const safePath = path.resolve(rootDir, '.' + (relPath.startsWith('/') ? relPath : '/' + relPath));
  if (safePath !== rootDir && !safePath.startsWith(rootDir + path.sep)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  if (isBlockedPath(relPath, safePath)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  fs.stat(safePath, (statErr, stats) => {
    if (statErr || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }

    const ext = path.extname(safePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const range = req.headers.range;

    if (ext === '.mp4' && range) {
      const total = stats.size;
      const match = /^bytes=(\d*)-(\d*)$/.exec(range);
      if (!match) {
        res.writeHead(416, { 'Content-Range': `bytes */${total}` });
        res.end();
        return;
      }
      const start = match[1] ? parseInt(match[1], 10) : 0;
      const end = match[2] ? Math.min(parseInt(match[2], 10), total - 1) : total - 1;
      if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= total) {
        res.writeHead(416, { 'Content-Range': `bytes */${total}` });
        res.end();
        return;
      }
      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${total}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': end - start + 1,
        'Content-Type': contentType,
        'Cache-Control': 'no-store'
      });
      fs.createReadStream(safePath, { start, end }).pipe(res);
      return;
    }

    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': stats.size,
      ...(ext === '.mp4' ? { 'Accept-Ranges': 'bytes' } : {}),
      'Cache-Control': 'no-store'
    });
    fs.createReadStream(safePath).pipe(res);
  });
});

server.listen(port, host, () => {
  console.log(`UGH! static server listening on http://${host}:${port}`);
});
