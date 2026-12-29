/**
 * WHAT THIS FILE DOES
 *   Lets visitors walk the matrix: arrow keys, Home and End, or pointing with the mouse.
 *   Enter and click are normal links to the project further down the page.
 */
import { STEPS } from './keys.js';
import { say } from './speech.js';
import { words } from './words.js';

export function startBrowsing({ grid, cursor, panel, sounds, entrance }) {
  const arrive = () => {
    const { row, column } = cursor;
    const cell = grid.cellAt(row, column);
    panel.showCell(row, column);
    sounds.step(row, column);
    if (sounds.on) say(`${cell.dataset.name ?? words.emptyCell}, ${words.place(row, column)}`);
    cell.firstElementChild.focus({ preventScroll: true });
  };

  grid.table.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (STEPS[event.key]) {
      event.preventDefault();
      entrance.stop();
      if (cursor.step(...STEPS[event.key])) arrive();
      else sounds.edge();
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      entrance.stop();
      cursor.moveTo(cursor.row, event.key === 'Home' ? 1 : grid.columns);
      arrive();
    }
  });

  const follow = (event) => {
    const cell = event.target.closest('td[data-row]');
    if (!cell || cell.classList.contains('is-here')) return;
    entrance.stop();
    const { row, column } = grid.placeOf(cell);
    cursor.moveTo(row, column);
    panel.showCell(row, column);
    if (event.type === 'pointerover') sounds.step(row, column);
  };
  grid.table.addEventListener('pointerover', follow);
  grid.table.addEventListener('focusin', follow);
}
