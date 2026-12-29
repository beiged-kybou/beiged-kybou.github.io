/** WHAT THIS FILE IS: the Experience section. Words: content/experience.js. */
import { html } from '../html.js';
import { section } from '../parts/section.js';
import { addressOf } from '../parts/address.js';

export const experience = (content) => section({
  id: 'experience',
  title: content.experience.title,
  body: html`<ul class="entries">
${content.experience.jobs.map((job) => html`<li class="entry">
<div><h3>${job.role} ${addressOf(content, job.project)}</h3><p class="entry-place">${job.place}</p>
<ul class="points">${job.points.map((point) => html`<li>${point}</li>`)}</ul></div>
<p class="entry-when">${job.when}<br>${job.kind}</p>
</li>
`)}</ul>`,
});
