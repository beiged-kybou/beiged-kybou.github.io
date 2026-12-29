/** WHAT THIS FILE IS: the main page. It puts the sections in the order of content/sections.js. */
import { html } from '../html.js';
import { document } from '../parts/document.js';
import { hero } from '../parts/hero.js';
import { footer } from '../parts/footer.js';
import { sectionTemplates } from '../sections/index.js';

export const homePage = (content) => document({
  content,
  title: content.site.title,
  description: content.site.description,
  scripts: true,
  body: html`${hero(content)}
<main id="content">
${content.sections.filter((one) => one.show).map((one) => sectionTemplates[one.id](content))}</main>
${footer(content)}`,
});
