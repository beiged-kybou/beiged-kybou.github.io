/**
 * WHAT THIS FILE DOES
 *   Remembers where the visitor is and slides the yellow cell there.
 *   Looks and speed: styles/matrix.css (.matrix-cursor).
 */
export function createCursor(root, grid) {
  const mark = root.querySelector('[data-cursor]');
  const place = { row: 1, column: 1 };

  const draw = () => {
    const cell = grid.cellAt(place.row, place.column).getBoundingClientRect();
    const frame = mark.offsetParent.getBoundingClientRect();
    mark.style.width = `${cell.width}px`;
    mark.style.height = `${cell.height}px`;
    mark.style.transform = `translate(${cell.left - frame.left}px, ${cell.top - frame.top}px)`;
  };

  const moveTo = (row, column) => {
    Object.assign(place, { row, column });
    for (const cell of grid.cells) {
      const here = grid.placeOf(cell);
      const isHere = here.row === row && here.column === column;
      cell.classList.toggle('is-here', isHere);
      cell.firstElementChild.tabIndex = isHere ? 0 : -1;
    }
    for (const head of grid.heads) {
      head.classList.toggle('is-here', Number(head.dataset.rowHead) === row || Number(head.dataset.columnHead) === column);
    }
    draw();
  };

  mark.hidden = false;
  new ResizeObserver(draw).observe(grid.table);
  moveTo(1, 1);

  return {
    get row() { return place.row; },
    get column() { return place.column; },
    moveTo,
    /** One step. Returns false when the edge is in the way. */
    step(down, right) {
      const row = place.row + down;
      const column = place.column + right;
      if (row < 1 || column < 1 || row > grid.rows || column > grid.columns) return false;
      moveTo(row, column);
      return true;
    },
  };
}
