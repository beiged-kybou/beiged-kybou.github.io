/**
 * WHAT THIS FILE IS
 *   The list that connects a section's `id` in content/sections.js to its template.
 *   When you add a section, add it here too. See docs/add-a-section.md.
 */
import { about } from './about.js';
import { work } from './work.js';
import { research } from './research.js';
import { experience } from './experience.js';
import { leadership } from './leadership.js';
import { awards } from './awards.js';
import { skills } from './skills.js';
import { education } from './education.js';
import { activity } from './activity.js';
import { contact } from './contact.js';

export const sectionTemplates = { about, work, research, experience, leadership, awards, skills, education, activity, contact };
