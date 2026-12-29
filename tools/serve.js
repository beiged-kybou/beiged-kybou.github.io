/**
 * WHAT THIS FILE DOES
 *   Shows the website on your own computer while you edit: http://localhost:4000
 *   Run it with: npm run dev     Stop it with: Ctrl + C
 *   It builds again each time you save a file. Then refresh the browser.
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { watch } from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { ROOT } from './load-content.js';

const PORT = Number(process.env.PORT ?? 4000);
const DIST = path.join(ROOT, 'dist');
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.xml': 'application/xml', '.txt': 'text/plain',
};

const build = () => spawnSync(process.execPath, [path.join(ROOT, 'tools', 'build.js')], { stdio: 'inherit' });
build();

let timer;
for (const folder of ['content', 'templates', 'styles', 'scripts', 'assets']) {
  watch(path.join(ROOT, folder), { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(build, 150);
  });
}

createServer(async (request, response) => {
  const address = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  const file = path.join(DIST, address.endsWith('/') ? `${address}index.html` : address);
  if (!file.startsWith(DIST)) return response.writeHead(403).end();
  try {
    const body = await readFile(file);
    response.writeHead(200, { 'content-type': TYPES[path.extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-store' }).end(body);
  } catch {
    response.writeHead(404, { 'content-type': TYPES['.html'] }).end(await readFile(path.join(DIST, '404.html')));
  }
}).listen(PORT, '127.0.0.1', () => console.log(`Open http://localhost:${PORT}`));
