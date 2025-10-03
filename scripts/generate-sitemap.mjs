import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SITE_URL = 'https://www.aizamo.com';
const OUTPUT_PATH = path.join(__dirname, '../build/sitemap.xml');

const routes = [
  { path: '/', priority: 1.0, changefreq: 'weekly' },
  { path: '/get-started', priority: 0.9, changefreq: 'monthly' },
  { path: '/pricing', priority: 0.9, changefreq: 'monthly' },
  { path: '/solutions', priority: 0.8, changefreq: 'monthly' },
  { path: '/industries', priority: 0.8, changefreq: 'monthly' },
  { path: '/case-studies', priority: 0.8, changefreq: 'weekly' },
  { path: '/resources', priority: 0.7, changefreq: 'weekly' },
  { path: '/resources/faq', priority: 0.7, changefreq: 'monthly' },
  { path: '/blog', priority: 0.7, changefreq: 'weekly' },
  { path: '/help-center', priority: 0.6, changefreq: 'monthly' },
  { path: '/playbooks', priority: 0.6, changefreq: 'monthly' },
  { path: '/templates', priority: 0.6, changefreq: 'monthly' },
  { path: '/webinars', priority: 0.6, changefreq: 'weekly' },
  { path: '/roi-calculator', priority: 0.7, changefreq: 'monthly' },
  { path: '/about', priority: 0.6, changefreq: 'yearly' },
  { path: '/contact', priority: 0.6, changefreq: 'yearly' },
];

function generateSitemap() {
  const today = new Date().toISOString().split('T')[0];
  
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n\n';

  routes.forEach(route => {
    xml += '  <url>\n';
    xml += `    <loc>${SITE_URL}${route.path}</loc>\n`;
    xml += `    <lastmod>${today}</lastmod>\n`;
    xml += `    <changefreq>${route.changefreq}</changefreq>\n`;
    xml += `    <priority>${route.priority}</priority>\n`;
    xml += '  </url>\n\n';
  });

  xml += '</urlset>';
  return xml;
}

try {
  const sitemap = generateSitemap();
  fs.writeFileSync(OUTPUT_PATH, sitemap, 'utf8');
  console.log('✅ Sitemap generated successfully at:', OUTPUT_PATH);
  console.log(`📊 Total URLs: ${routes.length}`);
} catch (error) {
  console.error('❌ Error generating sitemap:', error);
  process.exit(1);
}