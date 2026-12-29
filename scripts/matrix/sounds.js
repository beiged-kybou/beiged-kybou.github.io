/**
 * WHAT THIS FILE DOES
 *   Makes the tones, with the same rules as Beatrix:
 *     step    moves from left to right with the column, and climbs with the row
 *     edge    a dull thud
 *     right   three rising notes        wrong   two falling notes
 *   No sound files are needed. Sound stays off until the visitor switches it on.
 *
 * HOW TO CHANGE IT
 *   LOW is the note of row 1. The last row sounds one octave higher. VOLUME goes from 0 to 1.
 */
import { words } from './words.js';

const LOW = 392;
const VOLUME = 0.22;

export function createSounds(root, grid) {
  const button = root.querySelector('[data-sound]');
  let audio = null;
  let on = false;

  const note = ({ pitch, start = 0, length = 0.12, side = 0, shape = 'sine', volume = VOLUME }) => {
    if (!on || !audio) return;
    const begin = audio.currentTime + start;
    const tone = new OscillatorNode(audio, { type: shape, frequency: pitch });
    const loudness = new GainNode(audio, { gain: 0.0001 });
    loudness.gain.exponentialRampToValueAtTime(volume, begin + 0.012);
    loudness.gain.exponentialRampToValueAtTime(0.0001, begin + length);
    tone.connect(loudness).connect(new StereoPannerNode(audio, { pan: side })).connect(audio.destination);
    tone.start(begin);
    tone.stop(begin + length + 0.03);
  };

  const portion = (value, most) => (most > 1 ? (value - 1) / (most - 1) : 0.5);

  const turn = (state) => {
    on = state;
    if (on) {
      audio ??= new AudioContext();
      audio.resume();
    }
    button.setAttribute('aria-pressed', String(on));
    button.textContent = on ? words.soundOn : words.soundOff;
  };
  button.addEventListener('click', () => {
    turn(!on);
    if (on) note({ pitch: LOW });
  });

  return {
    get on() { return on; },
    turn,
    step: (row, column) => note({ pitch: LOW * 2 ** portion(row, grid.rows), side: portion(column, grid.columns) * 1.8 - 0.9 }),
    edge() {
      note({ pitch: 110, length: 0.18, shape: 'square', volume: 0.08 });
      note({ pitch: 82, start: 0.05, length: 0.2, shape: 'square', volume: 0.07 });
    },
    right: () => [523, 659, 784].forEach((pitch, i) => note({ pitch, start: i * 0.11, length: 0.22 })),
    wrong: () => [330, 262].forEach((pitch, i) => note({ pitch, start: i * 0.17, length: 0.24 })),
  };
}
