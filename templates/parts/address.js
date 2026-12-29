/**
 * WHAT THIS FILE IS
 *   The small yellow "(row, column)" mark. Clicking it takes the visitor back to that cell of the matrix.
 */
import { html } from '../html.js';

export const address = (project) =>
  html`<a class="address" href="#cell-${project.row}-${project.column}" data-go-to-cell aria-label="${project.name}: row ${project.row}, column ${project.column} of the matrix">(${project.row}, ${project.column})</a>`;

/** The same mark, found by the project's file name. Shows nothing when there is no such project. */
export const addressOf = (content, slug) => {
  const project = content.projects.find((one) => one.slug === slug);
  return project ? address(project) : '';
};
