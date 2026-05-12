import * as esbuild from 'esbuild';
import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = process.cwd();
const dist = join(root, 'dist');
const assetsDir = join(dist, 'assets');
const siteUrl = (process.env.PUBLIC_SITE_URL || 'https://generel-redesign.local').replace(/\/$/, '');
const basePathInput = process.env.PUBLIC_BASE_PATH || '';
const basePath =
  basePathInput && basePathInput !== '/'
    ? `/${basePathInput.replace(/^\/+|\/+$/g, '')}`
    : '';
const assetsPath = `${basePath}/assets`;

await rm(dist, { recursive: true, force: true });
await mkdir(assetsDir, { recursive: true });

await esbuild.build({
  entryPoints: [join(root, 'src/main.tsx')],
  bundle: true,
  outfile: join(assetsDir, 'app.js'),
  format: 'esm',
  platform: 'browser',
  target: ['es2022'],
  jsx: 'automatic',
  minify: true,
  loader: {
    '.jpg': 'file',
    '.jpeg': 'file',
    '.png': 'file',
    '.svg': 'file',
  },
  assetNames: '[name]-[hash]',
  publicPath: assetsPath,
  define: {
    'import.meta.env.VITE_LEAD_STORAGE_KEY': JSON.stringify(
      process.env.VITE_LEAD_STORAGE_KEY || 'generel_quote_requests',
    ),
    'import.meta.env.VITE_PUBLIC_PHONE': JSON.stringify(
      process.env.VITE_PUBLIC_PHONE || '+79376670017',
    ),
    'import.meta.env.VITE_PUBLIC_BASE_PATH': JSON.stringify(basePath),
  },
});

const template = await readFile(join(root, 'index.html'), 'utf8');
const baseHtml = template
  .replace('<script type="module" src="/src/main.tsx"></script>', '')
  .replace(
    '</head>',
    `    <link rel="stylesheet" href="${assetsPath}/app.css" />\n  </head>`,
  )
  .replace(
    '</body>',
    `    <script type="module" src="${assetsPath}/app.js"></script>\n  </body>`,
  );

const renderHtml = ({ title, description, path }) =>
  baseHtml
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${description}" />`,
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${siteUrl}${path}" />`,
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${title}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${description}" />`,
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${siteUrl}${path}" />`,
    )
    .replaceAll('https://generel-redesign.local', siteUrl);

await writeFile(
  join(dist, 'index.html'),
  renderHtml({
    title: 'GENERAL — жесткая съемная тонировка от 2 400 ₽',
    description:
      'Жесткая съемная тонировка GENERAL: прайс от 2 400 ₽, быстрый расчет стоимости, каталог авто и доставка по России.',
    path: '/',
  }),
);

await mkdir(join(dist, 'video-reviews'), { recursive: true });
await writeFile(
  join(dist, 'video-reviews', 'index.html'),
  renderHtml({
    title: 'Видео отзывы GENERAL — съемная тонировка',
    description:
      'Видео отзывы клиентов и ролики установки жесткой съемной тонировки GENERAL на отдельной странице.',
    path: '/video-reviews/',
  }),
);

await copyFile(join(root, 'src/assets/hero-general.jpg'), join(dist, 'og-general.jpg'));
await writeFile(
  join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`,
);
await writeFile(join(dist, '.nojekyll'), '');
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}/</loc><priority>1.0</priority></url>\n  <url><loc>${siteUrl}/video-reviews/</loc><priority>0.7</priority></url>\n</urlset>\n`,
);

await esbuild.stop();
