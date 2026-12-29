/** WHAT THIS FILE IS: the Work section, one group per field. Words: content/fields.js and content/projects/. */
import { html } from '../html.js';
import { featuredProject, smallProject } from '../parts/project.js';

export const work = ({ fields, projects }) => html`<section class="work" id="work" aria-labelledby="work-title">
<h2 id="work-title">Work</h2>
${fields.map((field) => {
  const mine = projects.filter((project) => project.field === field.id);
  return html`<div class="field">
<div class="field-head"><h3>${field.name}</h3><p>${field.text}</p></div>
<div class="field-body">
${mine.filter((project) => project.featured).map(featuredProject)}
<div class="small-projects">
${mine.filter((project) => !project.featured).map(smallProject)}</div>
</div>
</div>
`;
})}</section>
`;
