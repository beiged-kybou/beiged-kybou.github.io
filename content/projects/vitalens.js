/** One project. What each line means: see _TEMPLATE.js in this folder. */
export default {
  name: 'VitaLens',
  field: 'health',
  order: 1,
  onCv: true,
  summary: 'Estimates heart rate, blood oxygen and blood pressure from a phone camera or a recorded video.',
  details: ['It works without contact: signal processing recovers the vital signs from the video itself.'],
  stack: ['Signal processing', 'Computer vision'],
};
