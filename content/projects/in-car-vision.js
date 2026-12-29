/** One project. What each line means: see _TEMPLATE.js in this folder. */
export default {
  name: 'In-car scene understanding',
  short: 'In-car vision',
  field: 'machine-learning',
  order: 2,
  onCv: true,
  when: '2026',
  team: 'Team IUT_event_horizon, four people',
  role: 'Reports',
  summary: 'Our entry to the ISU-Challenge at ICSE 2027, on vision-language models that look inside a car.',
  details: ['One track turns rendered scenes into realistic images that a model gets wrong. The other answers questions such as whether the seat belts are on.'],
  results: [
    'Track A: 30 of 30 scenes made the model fail',
    'Track B: 10,749 of 10,749 answers correct',
  ],
  stack: ['Python', 'PyTorch', 'Computer vision', 'LaTeX'],
  links: [
    { label: 'Code and reports', url: 'https://github.com/ishmam259/ISU-ICSE-2027' },
    { label: 'Challenge website', url: 'https://isu-challenge.github.io' },
  ],
};
