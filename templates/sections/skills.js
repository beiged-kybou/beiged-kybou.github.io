/**
 * WHAT THIS FILE IS
 *   The Skills section. Words: content/skills.js.
 *   Beside each skill it shows the addresses of the projects whose `stack` contains that skill.
 */
import { html } from '../html.js';
import { section } from '../parts/section.js';
import { address } from '../parts/address.js';

export const skills = ({ skills: words, projects }) => section({
  id: 'skills',
  title: words.title,
  text: words.text,
  body: html`<dl class="skills">
${words.groups.map((group) => html`<div><dt>${group.name}</dt><dd><ul>
${group.items.map((skill) => {
  const proof = projects.filter((project) => project.stack?.includes(skill));
  return html`<li><span>${skill}</span>${proof.map(address)}</li>
`;
})}</ul></dd></div>
`)}</dl>`,
});
