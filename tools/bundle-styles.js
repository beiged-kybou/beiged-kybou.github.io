/**
 * WHAT THIS FILE DOES
 *   Joins the style files into one, in the order written in styles/main.css,
 *   so visitors download one file and not fifteen.
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';

export async function bundleStyles(folder) {
  const main = await readFile(path.join(folder, 'main.css'), 'utf8');
  const files = [...main.matchAll(/@import\s+['"](.+?)['"]/g)].map((match) => match[1]);
  const parts = await Promise.all(files.map((file) => readFile(path.join(folder, file), 'utf8')));
  // Comments are for people who edit the files. Visitors do not need to download them.
  return parts.join('\n').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*\n+/g, '\n').trim() + '\n';
}
