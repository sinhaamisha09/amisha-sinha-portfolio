#!/usr/bin/env node
/**
 * Portfolio Dev Server
 * Uses sucrase to transpile JSX/ES modules on-the-fly
 * Serves everything via http with proper MIME types
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { transform } = require('./node_modules/sucrase/dist/index.js');

const PORT = 3000;
const ROOT = __dirname;

const MIME = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.jsx': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
};

// Build the full app bundle (simple concatenation approach won't work for modules)
// Instead, serve a proper HTML with importmap + sucrase transform endpoint

const server = http.createServer((req, res) => {
  let urlPath = req.url.split('?')[0];

  // Transform endpoint for JSX/ES modules
  if (urlPath.startsWith('/~transform/')) {
    const filePath = path.join(ROOT, urlPath.replace('/~transform/', ''));
    try {
      let src = fs.readFileSync(filePath, 'utf8');
      let result;
      const isJSX = filePath.endsWith('.jsx') || filePath.endsWith('.js');
      if (isJSX) {
        result = transform(src, {
          transforms: ['jsx', 'imports'],
          jsxPragma: 'React.createElement',
          jsxFragmentPragma: 'React.Fragment',
          filePath,
        });
        src = result.code;
      }
      res.writeHead(200, { 'Content-Type': 'application/javascript' });
      res.end(src);
    } catch (e) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end(`Transform error: ${e.message}\nFile: ${filePath}`);
    }
    return;
  }

  // Serve public assets
  if (urlPath === '/') urlPath = '/index.html';

  // Check public/ first, then root
  let filePath = path.join(ROOT, 'public', urlPath);
  if (!fs.existsSync(filePath)) {
    filePath = path.join(ROOT, urlPath);
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(ROOT, 'public', 'index.html');
  }

  const ext = path.extname(filePath);
  const mime = MIME[ext] || 'text/plain';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not found: ' + urlPath);
      return;
    }
    res.writeHead(200, {
      'Content-Type': mime,
      'Cache-Control': 'no-cache',
      'Access-Control-Allow-Origin': '*',
    });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`\n🚀 Portfolio running at http://localhost:${PORT}\n`);
});
