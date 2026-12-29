/**
 * WHAT THIS FILE DOES
 *   Looks for mistakes in the content files and explains them in plain words.
 *   The build stops when it finds one, so a mistake never reaches the live website.
 *
 * TO ADD A CHECK
 *   Add an `if (...) problems.push('...')` line. Say which file it is and how to fix it.
 */
import { existsSync } from 'node:fs';
import path from 'node:path';
import { ROOT } from './load-content.js';

const isWebAddress = (url) => /^(https:\/\/|mailto:|tel:)/.test(url ?? '');

export function checkContent(content, sectionTemplates) {
  const problems = [];
  const fieldIds = content.fields.map((field) => field.id);
  const slugs = content.projects.map((project) => project.slug);
  const image = (file) => existsSync(path.join(ROOT, 'assets', 'images', file));

  for (const project of [...content.projects, ...content.strayProjects]) {
    const file = `content/projects/${project.slug}.js`;
    if (!/^[a-z0-9-]+$/.test(project.slug)) problems.push(`${file}: use only small letters, numbers and dashes in the file name.`);
    for (const key of ['name', 'field', 'summary']) {
      if (!project[key]) problems.push(`${file}: "${key}" is missing. Every project needs one.`);
    }
    if (project.image && !image(project.image.file)) problems.push(`${file}: the picture "${project.image.file}" is not in assets/images.`);
    if (project.image && !project.image.alt) problems.push(`${file}: describe the picture in "alt", for people who cannot see it.`);
    for (const link of project.links ?? []) {
      if (!isWebAddress(link.url)) problems.push(`${file}: the link "${link.label}" must start with https://`);
    }
  }

  // A project whose field does not exist would silently vanish from the matrix, so look for it here.
  for (const { slug, field } of content.strayProjects) {
    if (field) problems.push(`content/projects/${slug}.js: the field "${field}" is not in content/fields.js. Use one of: ${fieldIds.join(', ')}.`);
  }

  for (const field of content.fields) {
    if (!content.projects.some((project) => project.field === field.id)) {
      problems.push(`content/fields.js: "${field.id}" has no projects, so its row would be empty. Add one or remove the field.`);
    }
  }

  const pointers = [
    ...content.research.topics.map((item) => ['content/research.js', item.project]),
    ...content.experience.jobs.map((item) => ['content/experience.js', item.project]),
    ...content.awards.items.map((item) => ['content/awards.js', item.project]),
  ];
  for (const [file, slug] of pointers) {
    if (slug && !slugs.includes(slug)) problems.push(`${file}: there is no project file called "${slug}.js" in content/projects.`);
  }

  for (const section of content.sections) {
    if (!sectionTemplates[section.id]) problems.push(`content/sections.js: "${section.id}" has no template. See docs/add-a-section.md.`);
  }
  for (const link of content.links) {
    if (!isWebAddress(link.url)) problems.push(`content/links.js: the link "${link.label}" must start with https://, mailto: or tel:`);
  }
  if (!image(content.person.portrait.file)) problems.push(`content/person.js: the photo "${content.person.portrait.file}" is not in assets/images.`);
  if (!image(content.site.shareImage)) problems.push(`content/site.js: the picture "${content.site.shareImage}" is not in assets/images.`);
  if (content.site.url.endsWith('/')) problems.push('content/site.js: remove the slash at the end of "url".');

  return problems;
}
