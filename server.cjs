const http = require('http');
const fs = require('fs');
const path = require('path');

const MIME = {
  'html': 'text/html; charset=utf-8',
  'css': 'text/css',
  'js': 'text/javascript',
  'json': 'application/json',
  'png': 'image/png',
  'jpg': 'image/jpeg',
  'ico': 'image/x-icon',
  'svg': 'image/svg+xml',
};

http.createServer((req, res) => {
  let filePath = req.url === '/' ? 'index.html' : req.url.slice(1).split('?')[0];
  filePath = path.join(__dirname, filePath);
  try {
    const data = fs.readFileSync(filePath);
    const ext = path.extname(filePath).slice(1);
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'text/plain',
      'Cache-Control': 'no-cache',
    });
    res.end(data);
  } catch (e) {
    res.writeHead(404);
    res.end('Not found: ' + req.url);
  }
}).listen(5173, () => {
  console.log('RosarioStore running at http://localhost:5173');
});
