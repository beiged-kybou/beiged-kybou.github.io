/**
 * WHAT THIS FILE IS
 *   The printable CV (cv.html). It uses the same content files as the website, so it is always up to date.
 *   Projects appear when they have `onCv: true`, with their `cvText` or else their `summary`. Looks and page size: styles/cv.css.
 *
 *   To get a PDF: open the page, press the button and choose "Save as PDF".
 */
import { html } from '../html.js';
import { document } from '../parts/document.js';

const block = (title, body) => html`<section><h2>${title}</h2>
${body}
</section>
`;
const line = (left, right, text) => html`<div class="cv-line"><p><strong>${left}</strong>${text && html`<br>${text}`}</p><p class="cv-when">${right}</p></div>
`;

export function cvPage(content) {
  const { person, links, education, experience, research, projects, leadership, awards, skills, about } = content;
  return document({
    content,
    title: `CV of ${person.name}`,
    description: `The CV of ${person.name}, ready to print.`,
    address: '/cv.html',
    bodyClass: 'cv',
    body: html`<div class="cv-tools"><a href="/">Back to the website</a><button type="button" class="button button-main" onclick="window.print()">Print or save as PDF</button></div>
<main class="cv-paper">
<header>
<h1>${person.name}</h1>
<p>${person.role}. ${person.location}</p>
<ul class="cv-links">${links.map((link) => html`<li><a href="${link.url}">${link.text}</a></li>`)}<li><a href="${content.site.url}">${content.site.url.replace('https://', '')}</a></li></ul>
</header>
<p class="cv-intro">${person.intro} ${about.availability}</p>
${block(education.title, education.schools.map((one) => line(one.place, html`${one.when}<br>${one.grade}`, one.degree)))}
${block(experience.title, experience.jobs.map((one) => line(`${one.place}, ${one.role.toLowerCase()}`, html`${one.when}<br>${one.kind}`, one.points.join(' '))))}
${block(research.title, html`${research.topics.map((one) => line(one.name, one.status, one.text))}<p><strong>Interests:</strong> ${research.interests.join(', ')}</p>`)}
${block('Selected projects', projects.filter((one) => one.onCv).map((one) => html`<div class="cv-line"><p><strong>${one.name}.</strong> ${one.cvText ?? one.summary}${one.role && html` <em>My part: ${one.role}.</em>`}${one.links && html` <a href="${one.links[0].url}">${one.links[0].url.replace(/^https:\/\//, '')}</a>`}</p></div>
`))}
${block(leadership.title, leadership.organisations.map((one) => line(one.name, one.when, one.roles.map((role) => role.role).join('; '))))}
${block(awards.title, awards.items.map((one) => line(one.result, one.when, one.event)))}
${block(skills.title, html`<dl class="cv-skills">${skills.groups.map((group) => html`<div><dt>${group.name}</dt><dd>${group.items.join(', ')}</dd></div>`)}</dl>`)}
</main>`,
  });
}
