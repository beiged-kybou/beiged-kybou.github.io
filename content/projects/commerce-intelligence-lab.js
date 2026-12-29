/** One project. What each line means: see _TEMPLATE.js in this folder. */
export default {
  name: 'Commerce Intelligence Lab',
  short: 'Commerce Lab',
  field: 'data-systems',
  order: 1,
  featured: true,
  onCv: true,
  cvText: 'Turned about a million raw order lines into a dashboard on sales, customers and forecasts. Every line is accounted for and every run can be repeated.',
  when: '2026',
  summary: 'What two years of shop orders can tell you, and what they cannot.',
  details: [
    'It turns about a million raw order lines from two real businesses into answers about sales, customers, deliveries and the weeks ahead. Every line is accounted for, totals are checked against the source, and each run can be repeated.',
    'Five forecasting models had to replay the past before one was trusted. A simple average did about as well as the complex ones, so the dashboard says so.',
  ],
  results: [
    '24% of the customers bring 70% of the sales',
    '286 once regular customers had not ordered for about eleven months',
    'R repeats the delivery figures of Python. If they differ, nothing is published',
  ],
  stack: ['Python', 'SQL', 'PostgreSQL', 'Pandas', 'scikit-learn', 'statsmodels', 'R', 'React', 'TypeScript', 'Docker', 'Grafana', 'Prometheus', 'Technical documentation'],
  links: [
    { label: 'Open the dashboard', url: 'https://commerce-intelligence-lab-swart.vercel.app' },
    { label: 'Code', url: 'https://github.com/beiged-kybou/commerce-intelligence-lab' },
  ],
  image: {
    file: 'commerce-intelligence-lab.webp',
    alt: 'The dashboard. A headline reads 39,516 orders brought in 18.9 million pounds, above a line chart of net sales per month.',
    width: 1200,
    height: 780,
  },
};
