/** One project. What each line means: see _TEMPLATE.js in this folder. */
export default {
  name: 'Beatrix',
  field: 'accessible-learning',
  order: 1,
  featured: true,
  onCv: true,
  when: '2026',
  role: 'Developed at 6DotsLab, as research assistant',
  summary: 'Audio-first lessons that teach blind children what a matrix is.',
  details: [
    'Children walk around a grid with the arrow keys and hear where they are. A tone moves from left to right with the column and climbs with the row, and a thud marks the edge. Position becomes something you can hear.',
    'The lessons lead from rows and columns to diagonals, the identity matrix and the transpose. Teachers can write lessons of their own and record their voice for them. In earlier versions of my CV it is called MatrixSense.',
  ],
  results: [
    '19 built-in lessons, in English and Bangla',
    'Works with the keyboard alone, and with the NVDA screen reader',
    'Runs from any static web host, such as a school server',
  ],
  stack: ['JavaScript', 'HTML', 'CSS', 'Python', 'Non-visual interfaces', 'Speech processing'],
  links: [{ label: 'Code', url: 'https://github.com/beiged-kybou/Beatrix-V0' }],
  image: {
    file: 'beatrix.webp',
    alt: 'A Beatrix lesson called What is a matrix, with large text above a three by three grid. The cell at row 2, column 2 is yellow.',
    width: 1200,
    height: 850,
  },
};
