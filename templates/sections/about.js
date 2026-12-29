/** WHAT THIS FILE IS: the About section. Words: content/about.js. Photo: content/person.js. */
import { html } from '../html.js';

export const about = ({ about: words, person: { portrait } }) => html`<section class="section section-about" id="about" aria-labelledby="about-title">
<img class="portrait" src="/assets/images/${portrait.file}" alt="${portrait.alt}" width="${portrait.width}" height="${portrait.height}">
<div class="about-words">
<h2 id="about-title">${words.title}</h2>
${words.paragraphs.map((one) => html`<p>${one}</p>
`)}${words.availability && html`<p><strong>${words.availability}</strong></p>`}
</div>
</section>
`;
