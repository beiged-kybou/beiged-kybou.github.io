/** WHAT THIS FILE CHECKS: that projects get the right place, and that mistakes in the content are noticed. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { placeProjects } from '../tools/place-projects.js';
import { loadContent } from '../tools/load-content.js';
import { checkContent } from '../tools/check-content.js';
import { sectionTemplates } from '../templates/sections/index.js';

const fields = [{ id: 'a' }, { id: 'b' }];
const project = (slug, field, order) => ({ slug, name: slug, field, order });

test('a project gets its row from its field and its column from its order', () => {
  const matrix = placeProjects(fields, [project('second', 'b', 2), project('first', 'b', 1), project('only', 'a', 1)]);
  const places = Object.fromEntries(matrix.projects.map((one) => [one.slug, [one.row, one.column]]));
  assert.deepEqual(places, { only: [1, 1], first: [2, 1], second: [2, 2] });
});

test('short rows are filled with empty cells', () => {
  const matrix = placeProjects(fields, [project('x', 'a', 1), project('y', 'b', 1), project('z', 'b', 2)]);
  assert.deepEqual([matrix.height, matrix.width], [2, 2]);
  assert.equal(matrix.cells[0][1], null);
});

test('the content of this website has no mistakes', async () => {
  assert.deepEqual(checkContent(await loadContent(), sectionTemplates), []);
});

test('mistakes are explained in plain words', async () => {
  const content = await loadContent();
  const broken = {
    ...content,
    projects: [{ ...content.projects[0], summary: '', image: { file: 'nothing.webp', alt: 'x' } }, ...content.projects.slice(1)],
    strayProjects: [{ slug: 'lost', name: 'Lost', summary: 'x', field: 'no-such-field' }],
    links: [{ label: 'Email', url: 'someone@example.com' }],
  };
  const text = checkContent(broken, sectionTemplates).join('\n');
  assert.match(text, /"summary" is missing/);
  assert.match(text, /"nothing\.webp" is not in assets\/images/);
  assert.match(text, /the field "no-such-field" is not in content\/fields\.js/);
  assert.match(text, /content\/links\.js: the link "Email" must start with/);
});
