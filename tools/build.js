/**
 * WHAT THIS FILE DOES
 *   Turns content + templates + styles + scripts + assets into the finished website in `dist`.
 *   Run it with: npm run build
 *
 * THE STEPS
 *   1. read the content     tools/load-content.js
 *   2. check it             tools/check-content.js
 *   3. make the pages       templates/
 *   4. join the styles      tools/bundle-styles.js
 *   5. copy scripts, pictures and icons
 */
import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { loadContent, ROOT } from './load-content.js';
import { checkContent } from './check-content.js';
import { bundleStyles } from './bundle-styles.js';
import { sectionTemplates } from '../templates/sections/index.js';
import { homePage } from '../templates/pages/home.js';
import { cvPage } from '../templates/pages/cv.js';
import { notFoundPage } from '../templates/pages/not-found.js';
import { sitemap, robots } from '../templates/pages/for-search-engines.js';

const DIST = path.join(ROOT, 'dist');
const content = await loadContent();

const problems = checkContent(content, sectionTemplates);
if (problems.length > 0) {
  console.error(`\nThe website was not built. Please fix ${problems.length === 1 ? 'this' : 'these'} first:\n`);
  for (const problem of problems) console.error(`  - ${problem}`);
  console.error('');
  process.exit(1);
}

await rm(DIST, { recursive: true, force: true });
await mkdir(DIST, { recursive: true });

const pages = {
  'index.html': homePage(content),
  'cv.html': cvPage(content),
  '404.html': notFoundPage(content),
  'sitemap.xml': sitemap(content),
  'robots.txt': robots(content),
  'styles.css': await bundleStyles(path.join(ROOT, 'styles')),
};
for (const [file, text] of Object.entries(pages)) await writeFile(path.join(DIST, file), String(text));

for (const folder of ['scripts', 'assets']) await cp(path.join(ROOT, folder), path.join(DIST, folder), { recursive: true });

console.log(`Built the website: ${content.projects.length} projects in a ${content.matrix.height} by ${content.matrix.width} matrix.`);
