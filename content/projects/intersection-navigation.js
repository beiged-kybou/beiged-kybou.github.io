/** One project. What each line means: see _TEMPLATE.js in this folder. */
export default {
  name: 'Intersection navigation',
  short: 'Self-driving',
  field: 'machine-learning',
  order: 1,
  onCv: true,
  team: 'Team of three',
  role: 'The Soft Actor-Critic engine, the replay buffer and the task-intent input',
  summary: 'A self-driving car that learns to cross an intersection without traffic lights.',
  details: ['We rebuilt a published method (Xiao et al., 2024) in the SUMO traffic simulator, then tested whether it helps to tell the car which way it means to turn.'],
  stack: ['Python', 'PyTorch', 'Reinforcement learning', 'SUMO'],
  links: [{ label: 'Code and report', url: 'https://github.com/Farhan41229/Drl-unsignalized-intersection-navigation' }],
};
