import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const assets = new Map([
  ['/', ['index.html', 'text/html']],
  ['/index.html', ['index.html', 'text/html']],
  ...['/studio', '/studio/', '/studio.html'].map(path => [path, ['studio.html', 'text/html']]),
  ['/style.css', ['style.css', 'text/css']],
  ...['app', 'catalog', 'home', 'render'].map(name => ['/' + name + '.js', [name + '.js', 'text/javascript']]),
]);

const server = createServer(async (request, response) => {
  const path = new URL(request.url, 'http://localhost').pathname;
  const asset = assets.get(path);
  try {
    const [filename, type] = asset ?? ['404.html', 'text/html'];
    const contents = await readFile(new URL('../public/' + filename, import.meta.url));
    response.writeHead(asset ? 200 : 404, { 'Content-Type': type + '; charset=utf-8', 'Cache-Control': 'no-store' });
    response.end(contents);
  } catch {
    response.writeHead(500).end();
  }
});
const port = Number(process.env.PORT || 4173);
server.listen(port, '127.0.0.1', () => console.log('Glaso listening at http://127.0.0.1:' + port));
