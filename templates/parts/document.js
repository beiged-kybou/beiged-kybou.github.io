/**
 * WHAT THIS FILE IS
 *   The outer frame of every page: the <head>, the fonts, the preview card and the scripts.
 *
 * TO CHANGE THE FONT
 *   Change FONT below, then the name in styles/tokens.css. See docs/change-the-look.md.
 */
import { html, raw } from '../html.js';

const FONT = 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400..800&display=swap';

export function document({ content, title, description, address = '/', bodyClass = '', scripts = false, hidden = false, body }) {
  const { site, person, links } = content;
  const about = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    url: site.url,
    description: site.description,
    image: `${site.url}/assets/images/${person.portrait.file}`,
    affiliation: { '@type': 'CollegeOrUniversity', name: content.education.schools[0].place },
    sameAs: links.filter((link) => link.url.startsWith('https://')).map((link) => link.url),
  };
  return html`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
${hidden ? html`<meta name="robots" content="noindex">` : html`<link rel="canonical" href="${site.url}${address}">`}
<meta property="og:type" content="profile">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${site.url}${address}">
<meta property="og:image" content="${site.url}/assets/images/${site.shareImage}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0d3331">
<link rel="icon" href="/assets/icons/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONT}">
<link rel="stylesheet" href="/styles.css">
${scripts ? html`<script type="module" src="/scripts/main.js"></script>` : ''}
<script type="application/ld+json">${raw(JSON.stringify(about).replace(/</g, '\\u003c'))}</script>
</head>
<body class="${bodyClass}">
${body}
</body>
</html>
`;
}
