/** One project. What each line means: see _TEMPLATE.js in this folder. */
export default {
  name: 'CommerceFlow',
  short: 'Commerce\u200bFlow', // \u200b is an invisible place where the word may break in a narrow cell
  field: 'data-systems',
  order: 2,
  featured: true,
  onCv: true,
  cvText: 'Brings the orders of a small shop from webhooks, spreadsheets and manual entry through one set of rules. Failed events wait with a reason and can be replayed.',
  when: '2026',
  summary: 'One place for the orders a small shop gets from its website, chat and spreadsheets.',
  details: [
    'Orders arrive as signed webhooks, CSV or Excel files, or typed in by hand, and all pass through the same rules. A repeated event is ignored. One that cannot be handled waits in a list with the reason, and can be replayed after the fix.',
    'From there it follows the work: leads, tasks, campaigns, stock, parcels, payments, roles and an audit log.',
  ],
  results: [
    'No order twice, no order lost',
    'The dashboard, the Excel report and the SQL views share one definition, so figures agree',
    'Six themes, from pixel art to plain',
  ],
  stack: ['Python', 'SQL', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'Docker', 'Grafana', 'Prometheus', 'Excel reports', 'Technical documentation'],
  links: [
    { label: 'Open the app', url: 'https://commerceflow-nu.vercel.app' },
    { label: 'Code', url: 'https://github.com/beiged-kybou/commerceflow' },
  ],
  image: {
    file: 'commerceflow.webp',
    alt: 'The CommerceFlow overview page shown in six colour themes, each with a pixel art street and a sales chart.',
    width: 1200,
    height: 552,
  },
};
