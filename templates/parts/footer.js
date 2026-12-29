/** WHAT THIS FILE IS: the last lines of the page. */
import { html } from '../html.js';

export const footer = ({ site, person }) => html`<footer class="footer">
<p>${person.name}, ${person.location}</p>
<p>Set in Atkinson Hyperlegible, drawn by the Braille Institute for readers with low vision. <a href="${site.sourceUrl}">See how this page is made</a>.</p>
</footer>`;
