/**
 * WHAT THIS FILE DOES
 *   When the page opens, the yellow cell takes a few steps to the first project.
 *   It shows that the matrix can be walked. It is silent, runs once, stops as soon as the visitor
 *   does something, and is skipped for people who prefer less motion.
 *
 * HOW TO CHANGE IT
 *   PATH is the walk, as [row, column]. PAUSE is the time per step in milliseconds.
 */
const PATH = [[3, 3], [3, 2], [2, 2], [2, 1], [1, 1]];
const PAUSE = 260;

export function playEntrance({ grid, cursor, panel }) {
  let timer = null;
  const stop = () => {
    clearTimeout(timer);
    timer = null;
  };

  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fits = PATH.every(([row, column]) => row <= grid.rows && column <= grid.columns);
  if (calm || !fits || location.hash) return { stop };

  const walk = (index) => {
    const [row, column] = PATH[index];
    cursor.moveTo(row, column);
    panel.showCell(row, column);
    timer = index + 1 < PATH.length ? setTimeout(walk, PAUSE, index + 1) : null;
  };
  walk(0);
  return { stop };
}
