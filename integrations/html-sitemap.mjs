import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function walkHtml(dir, baseDir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtml(full, baseDir, out);
    } else if (entry.isFile() && entry.name === 'index.html') {
      const rel = path.relative(baseDir, full).replace(/\\/g, '/');
      const urlPath = rel === 'index.html' ? '/' : `/${rel.replace(/\/index\.html$/, '/')}`;
      out.push({ full, urlPath });
    }
  }
  return out;
}

function getMeta(html, name) {
  const re = new RegExp(`<meta\\s+[^>]*name=["']${name}["'][^>]*content=["']([^"']*)["']`, 'i');
  const m = html.match(re);
  if (m) return m[1];
  const reRev = new RegExp(`<meta\\s+[^>]*content=["']([^"']*)["'][^>]*name=["']${name}["']`, 'i');
  return html.match(reRev)?.[1] ?? '';
}

function getCanonical(html) {
  const m = html.match(/<link\s+[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i);
  if (m) return m[1];
  const mRev = html.match(/<link\s+[^>]*href=["']([^"']*)["'][^>]*rel=["']canonical["']/i);
  return mRev?.[1] ?? '';
}

export default function htmlSitemap(siteUrl) {
  const cleanSite = siteUrl.replace(/\/$/, '');
  return {
    name: 'html-sitemap',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const distDir = fileURLToPath(dir);
        const today = new Date().toISOString().slice(0, 10);
        const pages = walkHtml(distDir, distDir);
        const entries = [];

        for (const { full, urlPath } of pages) {
          if (urlPath.startsWith('/app/')) continue;
          const html = fs.readFileSync(full, 'utf8');
          const robots = getMeta(html, 'robots').toLowerCase();
          if (robots.includes('noindex')) continue;
          const canonical = getCanonical(html);
          const expected = `${cleanSite}${urlPath}`;
          if (canonical !== expected) continue;
          const lastmod = getMeta(html, 'last-updated') || today;
          entries.push({ loc: expected, lastmod });
        }

        entries.sort((a, b) => a.loc.localeCompare(b.loc));

        const CHUNK = 40000;
        const sitemapFiles = [];
        for (let i = 0; i < Math.max(1, entries.length); i += CHUNK) {
          const slice = entries.slice(i, i + CHUNK);
          const idx = Math.floor(i / CHUNK);
          const filename = `sitemap-${idx}.xml`;
          const xml = [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
            ...slice.map((e) => `  <url><loc>${e.loc}</loc><lastmod>${e.lastmod}</lastmod></url>`),
            '</urlset>',
          ].join('\n');
          fs.writeFileSync(path.join(distDir, filename), xml, 'utf8');
          sitemapFiles.push(filename);
        }

        const indexXml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...sitemapFiles.map(
            (f) => `  <sitemap><loc>${cleanSite}/${f}</loc><lastmod>${today}</lastmod></sitemap>`,
          ),
          '</sitemapindex>',
        ].join('\n');
        fs.writeFileSync(path.join(distDir, 'sitemap-index.xml'), indexXml, 'utf8');
        console.log(`[html-sitemap] Wrote ${entries.length} URLs across ${sitemapFiles.length} sitemap(s).`);
      },
    },
  };
}
