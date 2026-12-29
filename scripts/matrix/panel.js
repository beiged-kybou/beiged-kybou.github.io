/**
 * WHAT THIS FILE DOES
 *   Writes the text under the matrix: the address, the name and one sentence about the project.
 */
import { words } from './words.js';

const element = (name, className, text) => Object.assign(document.createElement(name), { className, textContent: text });

export function createPanel(root, grid) {
  const status = root.querySelector('[data-status]');
  status.setAttribute('aria-live', 'off'); // while browsing, screen readers already read the focused cell

  return {
    showCell(row, column, before = '') {
      const { name, summary } = grid.cellAt(row, column).dataset;
      status.replaceChildren(
        ...(before ? [`${before} `] : []),
        element('span', 'address', `(${row}, ${column})`),
        ' ',
        ...(name ? [element('strong', '', `${name}.`), ` ${summary}`] : [words.emptyCell]),
      );
    },
    showText(text) { status.textContent = text; },
    /** In the game the text itself carries the news, so screen readers should announce it. */
    announce(on) { status.setAttribute('aria-live', on ? 'polite' : 'off'); },
  };
}
