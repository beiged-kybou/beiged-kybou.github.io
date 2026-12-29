# Change the look

## Colours

All colours are at the top of `styles/tokens.css`. The second block there is for dark mode, so change both.

One rule keeps the design together: **yellow means "a place in the matrix" or "you are here"**. Nothing else is yellow.

Keep text easy to read. Paste a text colour and its background into <https://webaim.org/resources/contrastchecker/> and look for at least 4.5.

## Font

The font is Atkinson Hyperlegible Next, drawn by the Braille Institute for readers with low vision. To use another one from Google Fonts:

1. Change the address in `FONT` in `templates/parts/document.js`.
2. Change `--font` in `styles/tokens.css`.

## Photo

Put the new photo in `assets/images` and write its name, size and description in `content/person.js`.

## The matrix

Its sizes are the four values at the top of `styles/matrix.css`. The walk when the page opens is in `scripts/matrix/entrance.js`.

## The picture shown when someone shares the link

Its design is `tools/share-picture.html`. Open that file in a browser, take a screenshot of the 1200 x 630 area,
and save it as `assets/images/share.png`.
