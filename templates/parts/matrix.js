/**
 * WHAT THIS FILE IS
 *   The matrix of projects at the top of the page, with its text panel and buttons.
 *   It is a normal table of links, so it also works without JavaScript and in screen readers.
 *   scripts/matrix/ adds the arrow keys, the sound and the covered game.
 *
 * HOW TO CHANGE IT
 *   What is in the cells   content/projects and content/fields.js
 *   Its looks              styles/matrix.css
 *   The words on buttons   below, and in scripts/matrix/words.js
 */
import { html } from '../html.js';

const cell = (project, row, column) => project
  ? html`<td id="cell-${row}-${column}" data-row="${row}" data-column="${column}" data-name="${project.name}" data-summary="${project.summary}"><a class="cell" href="#${project.slug}">${project.short ?? project.name}</a></td>`
  : html`<td id="cell-${row}-${column}" data-row="${row}" data-column="${column}"><span class="cell cell-empty"><span class="visually-hidden">Empty</span></span></td>`;

export function matrix({ matrix: { cells, width }, fields }) {
  const first = cells[0][0];
  return html`<section class="matrix" data-matrix aria-label="My projects as a matrix">
<div class="matrix-frame">
<table class="matrix-table">
<thead><tr><td></td>${Array.from({ length: width }, (_, c) => html`<th scope="col" data-column-head="${c + 1}">${c + 1}</th>`)}</tr></thead>
<tbody>
${cells.map((row, r) => html`<tr><th scope="row" data-row-head="${r + 1}"><span class="row-number">${r + 1}</span> <span class="row-name">${fields[r].name}</span></th>${row.map((project, c) => cell(project, r + 1, c + 1))}</tr>
`)}</tbody>
</table>
<div class="matrix-cursor" data-cursor hidden></div>
<div class="matrix-cover" data-cover tabindex="0" role="application" aria-label="Covered matrix. Arrow keys move, Enter answers, Space tells you where you are, Escape stops." hidden></div>
</div>
<div class="matrix-panel">
<p class="matrix-status" data-status aria-live="polite"><span class="address">(1, 1)</span> <strong>${first.name}.</strong> ${first.summary}</p>
<div class="matrix-actions" data-actions hidden>
<button type="button" class="button button-main" data-start-game>Try it without looking</button>
<button type="button" class="button" data-sound aria-pressed="false">Sound is off</button>
<p class="matrix-hint">Arrow keys move, Enter opens.</p>
</div>
<div class="matrix-pad" data-pad hidden>
<button type="button" class="button" data-press="ArrowLeft" aria-label="Left"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M11 2 4 8l7 6z"/></svg></button>
<button type="button" class="button" data-press="ArrowUp" aria-label="Up"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 11 8 4l6 7z"/></svg></button>
<button type="button" class="button" data-press="ArrowDown" aria-label="Down"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5l6 7 6-7z"/></svg></button>
<button type="button" class="button" data-press="ArrowRight" aria-label="Right"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 2l7 6-7 6z"/></svg></button>
<button type="button" class="button button-main" data-press="Enter">It is here</button>
<button type="button" class="button" data-press="Escape">Stop</button>
</div>
</div>
</section>`;
}
