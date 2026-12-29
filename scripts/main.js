/**
 * WHAT THIS FILE DOES
 *   Starts everything that moves or sounds on the main page. The page also works without it.
 *
 *   scripts/matrix/
 *     words.js      the sentences the matrix shows and speaks
 *     grid.js       knows which cell is where
 *     cursor.js     the yellow cell and its place
 *     panel.js      the text under the matrix
 *     sounds.js     the tones
 *     speech.js     the voice
 *     keys.js       which arrow key moves where
 *     browse.js     walking with the arrow keys or the mouse
 *     game.js       "Try it without looking"
 *     addresses.js  the yellow (row, column) marks elsewhere on the page
 *     entrance.js   the short walk when the page opens
 *   scripts/calendar.js   shows the newest weeks of the GitHub calendar on small screens
 */
import { createGrid } from './matrix/grid.js';
import { createCursor } from './matrix/cursor.js';
import { createPanel } from './matrix/panel.js';
import { createSounds } from './matrix/sounds.js';
import { startBrowsing } from './matrix/browse.js';
import { prepareGame } from './matrix/game.js';
import { connectAddresses } from './matrix/addresses.js';
import { playEntrance } from './matrix/entrance.js';
import { showLatestWeeks } from './calendar.js';

const root = document.querySelector('[data-matrix]');
if (root) {
  const grid = createGrid(root);
  const cursor = createCursor(root, grid);
  const panel = createPanel(root, grid);
  const sounds = createSounds(root, grid);
  const parts = { root, grid, cursor, panel, sounds };

  const entrance = playEntrance(parts);
  startBrowsing({ ...parts, entrance });
  prepareGame({ ...parts, entrance });
  connectAddresses({ ...parts, entrance });
  root.querySelector('[data-actions]').hidden = false;
}

showLatestWeeks(document.querySelector('[data-calendar]'));
