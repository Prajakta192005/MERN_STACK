<<<<<<< HEAD
// server-http.js
const http = require('http');
const url = require('url');

const PORT = 4000;

const server = http.createServer((req, res) => {
  // parse URL and query
  const parsed = url.parse(req.url, true);
  const path = parsed.pathname;
  const query = parsed.query;

  // routing
  if (path === '/' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`
      <h1>Node HTTP Demo</h1>
      <p>Try <a href="/time">/time</a> or <a href="/greet?name=Prajakta">/greet?name=Prajakta</a></p>
    `);
    return;
  }

  if (path === '/time' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(new Date().toString());
    return;
  }

  if (path === '/greet' && req.method === 'GET') {
    const name = query.name || 'friend';
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: `Hello, ${name}!`, ts: Date.now() }));
    return;
  }

  // unknown route
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not found');
});

server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
=======
// server-http.js
const http = require('http');
const url = require('url');

const PORT = 4000;

const server = http.createServer((req, res) => {
  // parse URL and query
  const parsed = url.parse(req.url, true);
  const path = parsed.pathname;
  const query = parsed.query;

  // routing
  if (path === '/' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`
      <h1>Node HTTP Demo</h1>
      <p>Try <a href="/time">/time</a> or <a href="/greet?name=Prajakta">/greet?name=Prajakta</a></p>
    `);
    return;
  }

  if (path === '/time' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(new Date().toString());
    return;
  }

  if (path === '/greet' && req.method === 'GET') {
    const name = query.name || 'friend';
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: `Hello, ${name}!`, ts: Date.now() }));
    return;
  }

  // unknown route
  res.writeHead(404, { 'Content-Type': 'text/plain' });
  res.end('Not found');
});

server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
>>>>>>> 661cfae05b10b2974ef50bcbe43d23f5093d0f95
