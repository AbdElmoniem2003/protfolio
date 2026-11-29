import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'dist', 'protfolio_1', 'browser');
const sitePath = join(root, 'src', 'app', 'core', 'config', 'site.ts');
const projectsPath = join(root, 'src', 'app', 'core', 'shared', 'interfaces', 'projects.ts');

if (!existsSync(outDir)) {
  console.error(`Build output not found: ${outDir}`);
  process.exit(1);
}

const siteSource = readFileSync(sitePath, 'utf8');
const siteUrlMatch = siteSource.match(/export const SITE_URL\s*=\s*'([^']+)'/);
if (!siteUrlMatch) {
  console.error('SITE_URL not found in site.ts');
  process.exit(1);
}

/** Match SeoService canonicals: origin only for home, no trailing slash on paths. */
const siteUrl = siteUrlMatch[1].replace(/\/+$/, '');

const projectsSource = readFileSync(projectsPath, 'utf8');
const slugs = [];
for (const line of projectsSource.split(/\r?\n/)) {
  const trimmed = line.trim();
  if (trimmed.startsWith('//')) continue;
  const match = trimmed.match(/^slug:\s*'([^']+)'/);
  if (match) slugs.push(match[1]);
}

const staticPaths = ['/', '/projects', '/skills', '/experience', '/about', '/contact'];
const paths = [...staticPaths, ...slugs.map((slug) => `/projects/${slug}`)];

function toLoc(path) {
  return path === '/' ? siteUrl : `${siteUrl}${path}`;
}

const lastmod = new Date().toISOString().slice(0, 10);
const urlEntries = paths
  .map(
    (path) => `  <url>
    <loc>${toLoc(path)}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`,
  )
  .join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

writeFileSync(join(outDir, 'sitemap.xml'), sitemap, 'utf8');
writeFileSync(join(outDir, 'robots.txt'), robots, 'utf8');

console.log(`Wrote sitemap.xml (${paths.length} URLs) and robots.txt → ${outDir}`);
