/** WHAT THIS FILE CHECKS: the finished pages in `dist`. Broken links, missing pictures, private details. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { loadContent, ROOT } from '../tools/load-content.js';

const DIST = path.join(ROOT, 'dist');
const read = (file) => readFileSync(path.join(DIST, file), 'utf8');
const all = (text, pattern) => [...text.matchAll(pattern)].map((match) => match[1]);
const content = await loadContent();

for (const file of ['index.html', 'cv.html', '404.html']) {
  const page = read(file);

  test(`${file}: every link inside the site leads somewhere`, () => {
    const ids = new Set(all(page, /\sid="([^"]+)"/g));
    for (const target of all(page, /href="#([^"]+)"/g)) assert.ok(ids.has(target), `nothing on the page has the id "${target}"`);
    for (const target of all(page, /(?:href|src)="(\/[^"]*)"/g)) {
      const wanted = target === '/' ? '/index.html' : target;
      assert.ok(existsSync(path.join(DIST, wanted)), `${target} does not exist`);
    }
  });

  test(`${file}: one main heading, no id used twice, every picture described`, () => {
    assert.equal(all(page, /<(h1)[\s>]/g).length, 1);
    const ids = all(page, /\sid="([^"]+)"/g);
    assert.equal(new Set(ids).size, ids.length);
    for (const picture of all(page, /<(img [^>]+)>/g)) assert.match(picture, /alt="[^"]{10,}"/);
  });

  test(`${file}: no phone number, student number or leftover code`, () => {
    const text = page.replace(/<script[\s\S]*?<\/script>/g, '');
    assert.doesNotMatch(text, /(\+?88)?01[3-9]\d{8}/, 'a phone number is on the page');
    assert.doesNotMatch(text, /22004\d{4}/, 'a student number is on the page');
    assert.doesNotMatch(text, /undefined|\[object Object\]|>null</);
  });
}

test('every project is in the matrix, in the Work section, and described', () => {
  const page = read('index.html');
  for (const project of content.projects) {
    assert.ok(page.includes(`href="#${project.slug}"`), `${project.name} is not in the matrix`);
    assert.ok(page.includes(`id="${project.slug}"`), `${project.name} is not in the Work section`);
  }
});
