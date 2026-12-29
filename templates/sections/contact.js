/** WHAT THIS FILE IS: the Contact section. Words: content/contact.js. Addresses: content/links.js. */
import { html } from '../html.js';
import { section } from '../parts/section.js';

export const contact = ({ contact: words, links }) => section({
  id: 'contact',
  title: words.title,
  body: html`<p class="contact-text">${words.text}</p>
<dl class="contact-links">${links.map((link) => html`<div><dt>${link.label}</dt><dd><a href="${link.url}">${link.text}</a></dd></div>`)}</dl>`,
});
