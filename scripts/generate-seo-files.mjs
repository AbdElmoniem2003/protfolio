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

// Cloudflare `not_found_handling: "404-page"` serves this file with HTTP 404.
const notFoundHtml = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Page not found — Abdelmoniem Ibrahim</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex, nofollow" />
    <meta name="theme-color" content="#0A0A0C" />
    <style>
      :root { color-scheme: dark; }
      body {
        margin: 0;
        min-height: 100vh;
        display: grid;
        place-content: center;
        font-family: system-ui, sans-serif;
        background: #0a0a0c;
        color: #f4f4f5;
        text-align: center;
        padding: 2rem;
      }
      p { color: #a1a1aa; }
      a {
        color: rgb(8, 151, 153);
        margin-inline: 0.75rem;
      }
    </style>
  </head>
  <body>
    <main>
      <p>404</p>
      <h1>Page not found</h1>
      <p>That route does not exist. Head home or browse projects.</p>
      <p>
        <a href="/">Home</a>
        <a href="/projects">Projects</a>
      </p>
    </main>
  </body>
</html>
`;
writeFileSync(join(outDir, '404.html'), notFoundHtml, 'utf8');

console.log(
  `Wrote sitemap.xml (${paths.length} URLs), robots.txt and 404.html → ${outDir}`,
);
