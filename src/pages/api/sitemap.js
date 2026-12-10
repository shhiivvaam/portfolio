const SITE = 'https://shhiivvaam.ambaycapital.com';

// Served at /sitemap.xml (see rewrites in next.config.js). Routes follow the active version.
export default function handler(req, res) {
  const routes = process.env.PORTFOLIO_VERSION === 'v1' ? ['/', '/about', '/projects'] : ['/'];
  const urls = routes.map((r) => `  <url><loc>${SITE}${r === '/' ? '/' : r}</loc></url>`).join('\n');
  res.setHeader('Content-Type', 'application/xml');
  res.setHeader('Cache-Control', 'public, s-maxage=86400');
  res.status(200).send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
}
