/**
 * WHAT THIS FILE DOES
 *   When someone clicks a yellow (row, column) mark, the page goes back up and the cursor walks to that cell.
 */
export function connectAddresses({ root, grid, cursor, panel, sounds, entrance }) {
  document.addEventListener('click', (event) => {
    const link = event.target.closest('[data-go-to-cell]');
    const cell = link && document.querySelector(link.hash);
    if (!cell || root.classList.contains('is-covered')) return;
    event.preventDefault();
    entrance.stop();
    const { row, column } = grid.placeOf(cell);
    cursor.moveTo(row, column);
    panel.showCell(row, column);
    sounds.step(row, column);
    root.scrollIntoView({ block: 'center' });
    cell.firstElementChild.focus({ preventScroll: true });
  });
}
