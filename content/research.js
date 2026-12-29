/**
 * WHAT THIS FILE IS
 *   Your research: the topics you work on now, and your wider interests.
 *
 * HOW TO CHANGE IT
 *   topics     copy a block to add one. `status` is a short note such as 'Undergraduate thesis',
 *              'Ongoing' or 'Published in ...'. `project` is optional: write a project's file name
 *              (without .js) to link to it.
 *   interests  a plain list of words.
 */
export default {
  title: 'Research',
  topics: [
    {
      name: 'Reinforcement learning for autonomous intersection management',
      status: 'Undergraduate thesis',
      text: 'How self-driving cars can learn to share an intersection safely.',
      project: 'intersection-navigation',
    },
    {
      name: 'Logical and propositional reasoning in language processing',
      status: 'Ongoing',
      text: 'Alongside it I have worked on sentiment analysis, scam detection and the detection of vulgar words.',
    },
    {
      name: 'Non-visual learning of mathematics',
      status: 'With 6DotsLab',
      text: 'How blind children can build a sense of rows, columns and space through sound and the keyboard.',
      project: 'beatrix',
    },
    {
      name: 'Vision-language models for in-car scenes',
      status: 'ISU-Challenge at ICSE 2027',
      text: 'Whether a model can tell if seat belts are on and who is in the car, and when it gets that wrong.',
      project: 'in-car-vision',
    },
  ],
  interests: [
    'Human-computer interaction',
    'Intelligent tutoring systems',
    'Question and knowledge tracing',
    'Computer vision',
    'Reinforcement learning',
    'Signal processing',
    'Natural language processing',
  ],
};
