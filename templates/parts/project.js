/**
 * WHAT THIS FILE IS
 *   How one project looks in the "Work" section.
 *     featuredProject   large, with picture, details and results (featured: true)
 *     smallProject      compact, for all others
 *   The words come from content/projects/*.js.
 */
import { html } from '../html.js';
import { address } from './address.js';

const links = (project) => project.links && html`<ul class="project-links">${project.links.map((link) => html`<li><a href="${link.url}">${link.label}<span class="visually-hidden"> of ${project.name}</span></a></li>`)}</ul>`;

const fact = (name, value) => value && html`<div><dt>${name}</dt><dd>${value}</dd></div>`;

const facts = (project) => (project.role || project.team || project.when || project.stack) && html`<dl class="project-facts">
${fact('My part', project.role)}${fact('Team', project.team)}${fact('When', project.when)}${fact('Skills used', project.stack?.join(', '))}
</dl>`;

const title = (project) => html`<h4>${project.name} ${address(project)}</h4>
<p class="project-summary">${project.summary}</p>`;

const results = (project) => project.results && html`<ul class="project-results">${project.results.map((one) => html`<li>${one}</li>`)}</ul>`;

const paragraphs = (project) => (project.details ?? []).map((one) => html`<p>${one}</p>`);

export const featuredProject = (project) => html`<article class="project project-featured" id="${project.slug}">
<div class="project-words">
${title(project)}
${paragraphs(project)}
${results(project)}
${links(project)}
</div>
<div class="project-side">
${project.image && html`<img src="/assets/images/${project.image.file}" alt="${project.image.alt}" width="${project.image.width}" height="${project.image.height}" loading="lazy">`}
${facts(project)}
</div>
</article>
`;

export const smallProject = (project) => html`<article class="project project-small" id="${project.slug}">
${title(project)}
${paragraphs(project)}
${results(project)}
${facts(project)}
${links(project)}
</article>
`;
