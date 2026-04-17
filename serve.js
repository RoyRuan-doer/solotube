const http = require('http');
const fs = require('fs');
const path = require('path');

const port = parseInt(process.argv[2] || '3000');
const dir = process.argv[3] || '.';

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

http.createServer((req, res) => {
  let filePath = path.join(dir, req.url === '/' ? 'index.html' : req.url);
  if (!fs.existsSync(filePath)) {
    // Try serving youtube-money-machine-workshop.html as default
    const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));
    if (files.length > 0 && req.url === '/') {
      filePath = path.join(dir, files[0]);
    } else {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
  }
  const ext = path.extname(filePath);
  const mime = mimeTypes[ext] || 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': mime });
  fs.createReadStream(filePath).pipe(res);
}).listen(port, () => console.log(`Serving ${dir} on http://localhost:${port}`));
