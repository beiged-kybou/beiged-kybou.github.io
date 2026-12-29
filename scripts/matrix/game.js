/**
 * WHAT THIS FILE DOES
 *   "Try it without looking": the matrix is covered, a cell is named, and the visitor finds it by ear.
 *   This is lesson 2 of Beatrix in small.
 *   The sentences are in words.js, the tones in sounds.js, the looks in styles/matrix-game.css.
 */
import { STEPS } from './keys.js';
import { say, hush } from './speech.js';
import { words } from './words.js';

const FEWEST_STEPS = 3; // a target closer than this would be too easy

export function prepareGame({ root, grid, cursor, panel, sounds, entrance }) {
  const cover = root.querySelector('[data-cover]');
  const pad = root.querySelector('[data-pad]');
  const actions = root.querySelector('[data-actions]');
  const startButton = root.querySelector('[data-start-game]');
  let target = null;
  let moves = 0;

  const tell = (text) => {
    panel.showText(text);
    say(text);
  };

  const pickTarget = () => {
    const choices = grid.cells.filter((cell) => {
      const { row, column } = grid.placeOf(cell);
      const isLast = target && target.row === row && target.column === column;
      return cell.dataset.name && row + column - 2 >= FEWEST_STEPS && !isLast;
    });
    return grid.placeOf(choices[Math.floor(Math.random() * choices.length)]);
  };

  const setCovered = (covered) => {
    root.classList.toggle('is-covered', covered);
    cover.hidden = !covered;
    pad.hidden = !covered;
    actions.hidden = covered;
    grid.table.inert = covered;
    panel.announce(covered);
  };

  const start = () => {
    entrance.stop();
    sounds.turn(true);
    target = pickTarget();
    moves = 0;
    cursor.moveTo(1, 1);
    cover.textContent = words.task(target.row, target.column);
    setCovered(true);
    cover.focus({ preventScroll: true });
    const help = matchMedia('(hover: none)').matches ? words.helpTouch : words.help;
    tell(`${words.task(target.row, target.column)} ${help}`);
  };

  const stop = () => {
    setCovered(false);
    hush();
    panel.showCell(cursor.row, cursor.column);
    startButton.focus({ preventScroll: true });
  };

  const answer = () => {
    const { row, column } = cursor;
    if (row !== target.row || column !== target.column) {
      sounds.wrong();
      return tell(words.wrong(row, column));
    }
    sounds.right();
    setCovered(false);
    startButton.textContent = words.again;
    panel.showCell(row, column, words.found(moves));
    say(`${words.found(moves)} ${grid.cellAt(row, column).dataset.name}.`);
    startButton.focus({ preventScroll: true });
  };

  const press = (key) => {
    if (STEPS[key]) {
      hush();
      if (!cursor.step(...STEPS[key])) {
        sounds.edge();
        panel.showText(words.edge);
        return;
      }
      moves += 1;
      sounds.step(cursor.row, cursor.column);
      // As in Beatrix, only the first cell speaks. The others are silent: listen to the tone.
      if (cursor.row === 1 && cursor.column === 1) tell(words.youAreAt(1, 1));
      else panel.showText(words.task(target.row, target.column));
    } else if (key === 'Enter') answer();
    else if (key === ' ') tell(words.youAreAt(cursor.row, cursor.column));
    else if (key === 'Escape') stop();
    else return false;
    return true;
  };

  startButton.addEventListener('click', start);
  cover.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (press(event.key) !== false) event.preventDefault();
  });
  pad.addEventListener('click', (event) => {
    const button = event.target.closest('[data-press]');
    if (button) press(button.dataset.press);
  });
  pad.addEventListener('keydown', (event) => {
    if (STEPS[event.key] || event.key === 'Escape') {
      event.preventDefault();
      press(event.key);
    }
  });
}
