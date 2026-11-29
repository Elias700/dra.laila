// Gera public/robots.txt e public/sitemap.xml para o LANÇAMENTO, com o domínio real.
// Uso: npm run seo:files -- https://seudominio.com.br
// Lembre também de: SITE.launched = true e SITE.domain = '<domínio>' em src/app/core/data/site-content.ts
import { writeFile } from 'node:fs/promises';

const domain = (process.argv[2] ?? '').replace(/\/+$/, '');
if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i.test(domain)) {
  console.error('Informe o domínio com https, ex.: npm run seo:files -- https://seudominio.com.br');
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const urls = ['/', '/politica-de-privacidade'];

await writeFile(
  'public/robots.txt',
  `User-agent: *\nAllow: /\n\nSitemap: ${domain}/sitemap.xml\n`,
);
await writeFile(
  'public/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${domain}${u}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`,
);
console.log(`robots.txt e sitemap.xml gerados para ${domain}`);
