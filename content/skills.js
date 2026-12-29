/**
 * WHAT THIS FILE IS
 *   Your skills, in groups.
 *
 * THE CLEVER PART
 *   When a skill has the same spelling as an entry in a project's `stack`, the page shows that
 *   project's address beside it, for example "PostgreSQL (2, 2) (4, 1)". So your skills point at
 *   proof, and you never have to keep the two lists in step by hand.
 *
 * HOW TO CHANGE IT
 *   Add or remove words. Copy a group to add a new one.
 */
export default {
  title: 'Skills',
  text: 'The numbers in brackets are places in the matrix where I used it.',
  groups: [
    { name: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'C++', 'C', 'Assembly', 'HTML', 'CSS'] },
    { name: 'Web', items: ['React', 'Next.js', 'Tailwind CSS', 'FastAPI', 'Express'] },
    { name: 'Data', items: ['PostgreSQL', 'MySQL', 'Oracle SQL', 'MongoDB', 'Pandas', 'NumPy', 'statsmodels', 'Grafana', 'Prometheus', 'Excel reports'] },
    { name: 'Machine learning', items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'XGBoost', 'OpenCV', 'Reinforcement learning', 'Computer vision', 'Signal processing', 'Natural language processing'] },
    { name: 'Accessibility and design', items: ['Non-visual interfaces', 'Speech processing', 'Braille translation', 'UI and UX design'] },
    { name: 'Tools', items: ['Git and GitHub', 'Docker', 'LaTeX', 'Canva', 'Microsoft Office', 'Technical documentation'] },
    { name: 'Spoken languages', items: ['Bangla', 'English'] },
  ],
};
