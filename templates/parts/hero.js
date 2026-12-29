/**
 * WHAT THIS FILE IS
 *   The dark opening of the page: menu, name, headline, links and the matrix.
 *   The words come from content/person.js and content/links.js.
 */
import { html } from '../html.js';
import { siteMenu } from './site-menu.js';
import { matrix } from './matrix.js';

export const hero = (content) => html`<header class="hero">
${siteMenu(content)}
<div class="hero-inside">
<div class="hero-words">
<h1>${content.person.name}</h1>
<p class="headline">${content.person.headline}</p>
<p class="intro">${content.person.intro}</p>
<ul class="hero-links">${content.links.map((link) => html`<li><a href="${link.url}">${link.label}</a></li>`)}</ul>
</div>
${matrix(content)}
</div>
</header>`;
