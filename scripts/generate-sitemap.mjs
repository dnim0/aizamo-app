// WHY: Build-time sitemap from routesMeta.js without touching frontend configs.
import { promises as fs } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = process.cwd();
const FRONTEND = path.join(ROOT, 'frontend');
const BUILD = path.join(ROOT, 'build');
const ROUTES_META_FILE = path.join(FRONTEND, 'src', 'seo', 'routesMeta.js');

const BASE = (process.env.PUBLIC_BASE_URL || 'https://www.aizamo.com').replace(/\/+$/, '');
const CHANGEFREQ = 'weekly';

function isIndexable(p) {
  return typeof p === 'string' && p.startsWith('/') && !p.includes(':') && !p.includes('*');
}

async function loadRoutesMetaVM(file) {
  let src = await fs.readFile(file, 'utf8');
  // WHY: Force ORIGIN at build time; avoid window usage.
  src = src.replace(
    /const\s+ORIGIN[\s\S]*?;\s*/m,
    `const ORIGIN = process.env.PUBLIC_BASE_URL || 'https://www.aizamo.com';\n`
  );
  // WHY: Convert ESM default export → CJS for vm.
  src = src.replace(/\bexport\s+default\b/, 'module.exports =');

  const sandbox = { module: { exports: {} }, exports: {}, process, console };
  vm.createContext(sandbox);
  new vm.Script(src, { filename: 'routesMeta.js' }).runInContext(sandbox);
  return sandbox.module.exports || {};
}

async function main() {
  const routesMeta = await loadRoutesMetaVM(ROUTES_META_FILE);
  const paths = Object.keys(routesMeta).filter(isIndexable);
  paths.sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)));

  const today = new Date().toISOString().slice(0, 10);
  const xmlItems = paths.map((p) => {
    const loc = `${BASE}${p}`;
    const priority = p === '/' ? '1.0' : '0.7';
    return `  <url><loc>${loc}</loc><changefreq>${CHANGEFREQ}</changefreq><priority>${priority}</priority><lastmod>${today}</lastmod></url>`;
    });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xmlItems.join('\n')}
</urlset>
`;
  await fs.mkdir(BUILD, { recursive: true });
  await fs.writeFile(path.join(BUILD, 'sitemap.xml'), xml, 'utf8');
  console.log(`✔ sitemap.xml → build/sitemap.xml (${paths.length} URLs)`);
}

main().catch((e) => {
  console.error('✖ sitemap generation failed', e);
  process.exit(1);
});
