/**
 * WHAT THIS FILE DOES
 *   The small helper all templates use to write HTML:
 *     html`<p>${text}</p>`
 *   Anything you put in ${...} is made safe (a "<" in your text cannot break the page),
 *   lists are joined, and empty values (null, undefined, false) disappear.
 */
class Safe {
  constructor(text) { this.text = text; }
  toString() { return this.text; }
}

const escape = (text) =>
  String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const show = (value) => {
  if (value === null || value === undefined || value === false || value === true) return '';
  if (Array.isArray(value)) return value.map(show).join('');
  return value instanceof Safe ? value.text : escape(value);
};

export const html = (strings, ...values) =>
  new Safe(strings.reduce((page, text, i) => page + show(values[i - 1]) + text));

/** Only for text that is already HTML or JSON you made yourself. */
export const raw = (text) => new Safe(text);
