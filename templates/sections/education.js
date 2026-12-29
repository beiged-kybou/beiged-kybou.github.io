/** WHAT THIS FILE IS: the Education section. Words: content/education.js. */
import { html } from '../html.js';
import { section } from '../parts/section.js';

export const education = (content) => section({
  id: 'education',
  title: content.education.title,
  body: html`<ul class="entries">
${content.education.schools.map((school) => html`<li class="entry">
<div><h3>${school.place}</h3><p>${school.degree}</p></div>
<p class="entry-when">${school.when}<br>${school.grade}</p>
</li>
`)}</ul>`,
});
