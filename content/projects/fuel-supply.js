/** One project. What each line means: see _TEMPLATE.js in this folder. */
export default {
  name: 'Fuel supply intelligence',
  short: 'Fuel supply',
  field: 'data-systems',
  order: 3,
  onCv: true,
  when: '2026',
  team: 'Team GTA 7, four people',
  role: 'The whole operator console, and the automatic approval mode',
  summary: 'Our final entry at the BUP CSE Fest 2026 Hackathon. It spots fuel shortages early and plans the deliveries that prevent them.',
  details: ['It ran against a simulator of a fuel network, so all of its data is simulated. We reached the final with GridWise, which plans the energy use of a campus.'],
  results: ['In the same simulated crisis, 100% of demand was met with the platform and 83.4% without it'],
  stack: ['Next.js', 'React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Docker', 'Prometheus', 'Grafana'],
  links: [
    { label: 'Code', url: 'https://github.com/ishmam259/gta7-fuel-supply' },
    { label: 'GridWise code', url: 'https://github.com/ishmam259/gta_7' },
  ],
};
