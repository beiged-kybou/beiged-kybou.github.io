# Add a new kind of section

Say you want a section "Talks".

1. **Content.** Create `content/talks.js`. Copy `content/awards.js` as a start.
2. **Template.** Create `templates/sections/talks.js`. Copy `templates/sections/awards.js` and change `awards` to `talks`.
3. **Connect it.** In `templates/sections/index.js`, import `talks` and add it to the list at the bottom.
4. **Place it.** In `content/sections.js`, add `{ id: 'talks', show: true, menu: 'Talks' }` where you want it.

The styles for lists with a date (`styles/entries.css`) work for it straight away.

To **hide** a section, set `show: false` in `content/sections.js`. To **move** it, move its line.
