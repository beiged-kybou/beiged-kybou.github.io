/**
 * WHAT THIS FILE DOES
 *   Reads the table in the page and answers questions about it: how big is it, what is in a cell.
 *   It also tells screen readers that the table can be walked with the arrow keys.
 */
export function createGrid(root) {
  const table = root.querySelector('table');
  const cells = [...table.querySelectorAll('td[data-row]')];
  const number = (cell, name) => Number(cell.dataset[name]);

  table.setAttribute('role', 'grid');
  table.setAttribute('aria-label', 'Projects. Use the arrow keys to move.');
  for (const cell of cells) cell.setAttribute('role', 'gridcell');

  return {
    table,
    rows: Math.max(...cells.map((cell) => number(cell, 'row'))),
    columns: Math.max(...cells.map((cell) => number(cell, 'column'))),
    cells,
    cellAt: (row, column) => cells.find((cell) => number(cell, 'row') === row && number(cell, 'column') === column),
    placeOf: (cell) => ({ row: number(cell, 'row'), column: number(cell, 'column') }),
    heads: [...table.querySelectorAll('[data-row-head], [data-column-head]')],
  };
}
