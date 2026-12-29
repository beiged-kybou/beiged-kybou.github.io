/** WHAT THIS FILE IS: two small files that help search engines find the pages. */
export const sitemap = ({ site }) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${site.url}/</loc></url>
  <url><loc>${site.url}/cv.html</loc></url>
</urlset>
`;

export const robots = ({ site }) => `User-agent: *
Allow: /
Sitemap: ${site.url}/sitemap.xml
`;
