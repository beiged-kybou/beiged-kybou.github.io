/**
 * WHAT THIS FILE IS
 *   The frame every section shares: title on the left, content on the right.
 */
import { html } from '../html.js';

export const section = ({ id, title, text, body }) => html`<section class="section section-${id}" id="${id}" aria-labelledby="${id}-title">
<div class="section-head">
<h2 id="${id}-title">${title}</h2>
${text && html`<p>${text}</p>`}
</div>
<div class="section-body">
${body}
</div>
</section>
`;
