/**
 * WHAT THIS FILE IS
 *   Every sentence the matrix shows or speaks. Change the text between the quotes.
 *   ${...} is filled in by itself: keep those parts.
 */
export const words = {
  place: (row, column) => `row ${row}, column ${column}`,
  emptyCell: 'Nothing here yet.',

  soundOn: 'Sound is on',
  soundOff: 'Sound is off',

  start: 'Try it without looking',
  again: 'Find another cell',
  task: (row, column) => `Find row ${row}, column ${column}.`,
  help: 'You start at row 1, column 1. The tone climbs with the row and moves right with the column. Arrow keys move, Enter answers, Space tells you where you are.',
  helpTouch: 'You start at row 1, column 1. The tone climbs with the row and moves right with the column. Use the buttons below.',
  youAreAt: (row, column) => `You are at row ${row}, column ${column}.`,
  edge: 'That is the edge.',
  wrong: (row, column) => `Not here. You are at row ${row}, column ${column}.`,
  found: (moves) => `You found it in ${moves} ${moves === 1 ? 'move' : 'moves'}.`,
  stopped: 'Stopped.',
};
