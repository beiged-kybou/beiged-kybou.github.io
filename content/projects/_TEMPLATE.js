/**
 * COPY THIS FILE TO ADD A PROJECT.
 *   1. Copy it and rename the copy, for example my-new-project.js. Small letters and dashes only.
 *      (Files that start with an underscore, like this one, are ignored.)
 *   2. Fill in the values below. Delete the optional lines you do not need.
 *   3. Save. The project appears in the matrix, in "Work", beside your skills and on the CV.
 */
export default {
  // REQUIRED ------------------------------------------------------------------
  name: 'Full project name',
  field: 'software',          // the row: an `id` from content/fields.js
  order: 5,                   // the column: 1 is the first cell of the row
  summary: 'One sentence that says what it is and who it is for.',

  // OPTIONAL ------------------------------------------------------------------
  short: 'Short name',        // used in the small matrix cells when the name is long
  featured: false,            // true = large, with a picture and all details
  when: '2026',
  role: 'What you did yourself. Important for team projects.',
  team: 'Team name or size',
  details: ['A paragraph.', 'Another paragraph.'],     // shown on the page
  results: ['A fact or a number that you can prove.'], // shown as a list
  stack: ['Python', 'React'], // spell these like content/skills.js so the two connect
  links: [
    { label: 'Code', url: 'https://github.com/...' },
    { label: 'Live demo', url: 'https://...' },
  ],
  image: { file: 'my-picture.webp', alt: 'Describe the picture for people who cannot see it', width: 1200, height: 750 },
  onCv: true,                 // true = also on the printable CV
  cvText: 'A sentence for the CV, when the summary does not work there.',
};
