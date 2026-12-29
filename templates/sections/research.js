/** WHAT THIS FILE IS: the Research section. Words: content/research.js. */
import { html } from '../html.js';
import { section } from '../parts/section.js';
import { addressOf } from '../parts/address.js';

export const research = (content) => section({
  id: 'research',
  title: content.research.title,
  body: html`<ul class="entries">
${content.research.topics.map((topic) => html`<li class="entry">
<div><h3>${topic.name} ${addressOf(content, topic.project)}</h3><p>${topic.text}</p></div>
<p class="entry-when">${topic.status}</p>
</li>
`)}</ul>
<h3 class="list-title">Interests</h3>
<ul class="words">${content.research.interests.map((one) => html`<li>${one}</li>`)}</ul>`,
});
