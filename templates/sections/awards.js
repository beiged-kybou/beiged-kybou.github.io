/** WHAT THIS FILE IS: the Awards section. Words: content/awards.js. */
import { html } from '../html.js';
import { section } from '../parts/section.js';
import { addressOf } from '../parts/address.js';

export const awards = (content) => section({
  id: 'awards',
  title: content.awards.title,
  body: html`<ul class="entries">
${content.awards.items.map((one) => html`<li class="entry">
<div><h3>${one.result} ${addressOf(content, one.project)}</h3><p>${one.bangla && html`<span lang="bn">${one.bangla}</span>, `}${one.event}</p></div>
<p class="entry-when">${one.when}</p>
</li>
`)}</ul>`,
});
