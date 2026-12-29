/** WHAT THIS FILE IS: the Leadership section. Words: content/leadership.js. */
import { html } from '../html.js';
import { section } from '../parts/section.js';

export const leadership = (content) => section({
  id: 'leadership',
  title: content.leadership.title,
  body: html`<ul class="entries">
${content.leadership.organisations.map((one) => html`<li class="entry">
<div><h3>${one.name}</h3>
<ul class="roles">${one.roles.map((role) => html`<li><span class="role-name">${role.role}</span>${one.roles.length > 1 && html`<span class="role-when">${role.when}</span>`}${role.note && html`<span class="role-note">${role.note}</span>`}</li>`)}</ul></div>
<p class="entry-when">${one.when}</p>
</li>
`)}</ul>`,
});
