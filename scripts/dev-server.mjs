import { createReadStream, existsSync } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const portArg = args.find((arg, index) => arg === '--port' || args[index - 1] === '--port');
const port =
  portArg === '--port'
    ? Number(args[args.indexOf('--port') + 1])
    : Number(process.env.PORT || portArg || 5173);
const shouldBuild = !args.includes('--no-build');
const root = process.cwd();
const dist = join(root, 'dist');

if (shouldBuild || !existsSync(join(dist, 'index.html'))) {
  await import('./build-static.mjs');
}

const mime = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url || '/', `http://${request.headers.host}`);
    const cleanPath = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, '');
    let filePath = join(dist, cleanPath === '/' ? 'index.html' : cleanPath);

    if (!filePath.startsWith(dist)) {
      response.writeHead(403);
      response.end('Forbidden');
      return;
    }

    if (existsSync(filePath) && (await stat(filePath)).isDirectory()) {
      const nestedIndex = join(filePath, 'index.html');
      filePath = existsSync(nestedIndex) ? nestedIndex : join(dist, 'index.html');
    }

    if (!existsSync(filePath)) {
      filePath = join(dist, 'index.html');
    }

    response.writeHead(200, {
      'Content-Type': mime[extname(filePath)] || 'application/octet-stream',
    });
    createReadStream(filePath).pipe(response);
  } catch (error) {
    response.writeHead(500);
    response.end(error instanceof Error ? error.message : 'Server error');
  }
});

server.listen(port, '0.0.0.0', () => {
  const scriptName = fileURLToPath(import.meta.url).split('/').pop();
  console.log(`${scriptName} serving http://localhost:${port}`);
});
