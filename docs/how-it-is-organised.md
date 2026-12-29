# How the website is organised

Every file has one job and says at its top what that job is and how to change it.

```
content/      WHAT the site says. You will work here most of the time.
templates/    How the content becomes HTML.
styles/       How it looks.
scripts/      What moves and sounds in the browser.
assets/       Pictures and the small tab icon.
tools/        Builds, checks and previews the site.
tests/        Checks that run before every publish.
docs/         These guides.
```

## What happens when you save and push

1. `tools/load-content.js` reads all files in `content`.
2. `tools/place-projects.js` gives each project its place (row, column) in the matrix.
3. `tools/check-content.js` looks for mistakes. If it finds one, the live site stays as it was, and the message says which file to fix.
4. `templates` turn the content into pages.
5. The tests look for broken links, missing pictures and private details.
6. GitHub publishes the result.

## Where do I change...

| I want to change | File |
| --- | --- |
| The big sentence, the introduction, the photo | `content/person.js` |
| The About text | `content/about.js` |
| A project | `content/projects/<project>.js` |
| The rows of the matrix | `content/fields.js` |
| Research topics and interests | `content/research.js` |
| Jobs and training | `content/experience.js` |
| Clubs and roles | `content/leadership.js` |
| Awards | `content/awards.js` |
| CGPA, schools | `content/education.js` |
| Skills | `content/skills.js` |
| Email, GitHub, LinkedIn | `content/links.js` |
| The order of sections, the menu | `content/sections.js` |
| Title and text in Google | `content/site.js` |
| Colours, font, sizes | `styles/tokens.css` |
| The sentences of the matrix game | `scripts/matrix/words.js` |
| The tones | `scripts/matrix/sounds.js` |
| The printable CV | `templates/pages/cv.js` and `styles/cv.css` |

`content/activity.json` is written by GitHub every night. Leave it alone.
