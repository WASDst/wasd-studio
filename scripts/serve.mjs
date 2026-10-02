import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
const root = resolve('dist');
const portArgument = process.argv.indexOf('--port');
const port = Number(portArgument >= 0 ? process.argv[portArgument + 1] : process.env.PORT || 3000);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2', '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8' };
const config = JSON.parse(await readFile('vercel.json', 'utf8'));
// Local-only iframe QA. Vercel retains frame-ancestors 'none' in production.
const headers = Object.fromEntries(config.headers[0].headers.map(x => [x.key, x.value.replace('; upgrade-insecure-requests', '').replace("frame-ancestors 'none'", "frame-ancestors 'self'")]));
http.createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');
  if (url.pathname === '/') { response.writeHead(307, { Location: '/en/' }); response.end(); return; }
  if (url.pathname === '/projects' || url.pathname.startsWith('/projects/')) { response.writeHead(308, { Location: `/en${url.pathname}/`.replace(/\/+$/, '/') }); response.end(); return; }
  try {
    let file = resolve(root, '.' + decodeURIComponent(url.pathname));
    if (!file.startsWith(root + sep)) throw new Error('Invalid path');
    if ((await stat(file)).isDirectory()) file = resolve(file, 'index.html');
    const buffer = await readFile(file);
    response.writeHead(200, { ...headers, 'Content-Type': types[extname(file)] || 'application/octet-stream' }); response.end(buffer);
  } catch {
    const locale = url.pathname.startsWith('/pt-BR/') ? 'pt-BR' : 'en';
    response.writeHead(404, { ...headers, 'Content-Type': types['.html'] }); response.end(await readFile(resolve(root, `${locale}/404.html`)));
  }
}).listen(port, '0.0.0.0', () => console.log(`WASD.Studio: http://localhost:${port}`));
