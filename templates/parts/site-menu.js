/**
 * WHAT THIS FILE IS
 *   The menu at the top of the page. Its entries come from content/sections.js.
 */
import { html } from '../html.js';

export const siteMenu = ({ sections }) => html`<a class="skip-link" href="#content">Skip to the content</a>
<nav class="menu" aria-label="Main">
<ul>
${sections.filter((one) => one.show && one.menu).map((one) => html`<li><a href="#${one.id}">${one.menu}</a></li>
`)}</ul>
<a class="menu-cv" href="/cv.html">Printable CV</a>
</nav>`;
