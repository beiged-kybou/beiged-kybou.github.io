/** WHAT THIS FILE IS: the page people see when an address does not exist. */
import { html } from '../html.js';
import { document } from '../parts/document.js';

export const notFoundPage = (content) => document({
  content,
  title: 'Page not found',
  description: 'This page does not exist.',
  bodyClass: 'not-found',
  hidden: true,
  body: html`<main>
<h1>You walked off the edge of the matrix.</h1>
<p>There is no page at this address. <a href="/">Go back to the first cell</a>.</p>
</main>`,
});
