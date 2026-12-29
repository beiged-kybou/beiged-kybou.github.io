/**
 * WHAT THIS FILE DOES
 *   Reads everything in the content folder and returns it as one object.
 *   Every project file in content/projects is picked up by itself; files that start with _ are skipped.
 * YOU RARELY NEED TO CHANGE THIS.
 */
import { readdir, readFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { placeProjects } from './place-projects.js';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CONTENT = path.join(ROOT, 'content');

const load = async (file) => (await import(pathToFileURL(file).href)).default;

export async function loadContent() {
  const content = {};
  for (const file of await readdir(CONTENT)) {
    if (file.endsWith('.js')) content[file.slice(0, -3)] = await load(path.join(CONTENT, file));
  }

  const projects = [];
  for (const file of await readdir(path.join(CONTENT, 'projects'))) {
    if (!file.endsWith('.js') || file.startsWith('_')) continue;
    projects.push({ slug: file.slice(0, -3), ...(await load(path.join(CONTENT, 'projects', file))) });
  }

  content.activity = JSON.parse(await readFile(path.join(CONTENT, 'activity.json'), 'utf8').catch(() => 'null'));
  content.matrix = placeProjects(content.fields, projects);
  content.projects = content.matrix.projects;

  // Projects that point to a field that does not exist. check-content.js reports them.
  const known = new Set(content.fields.map((field) => field.id));
  content.strayProjects = projects.filter((project) => !known.has(project.field));
  return content;
}
