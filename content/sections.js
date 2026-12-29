/**
 * WHAT THIS FILE IS
 *   The order of the sections on the page, and which of them appear in the menu.
 *
 * HOW TO CHANGE IT
 *   Move a line up or down     the section moves on the page.
 *   show: false                hides the section without deleting its content.
 *   menu: 'Text'               adds it to the menu at the top. Leave `menu` out to keep it off the menu.
 *
 * TO ADD A NEW KIND OF SECTION
 *   See docs/add-a-section.md.
 */
export default [
  { id: 'about', show: true },
  { id: 'work', show: true, menu: 'Work' },
  { id: 'research', show: true, menu: 'Research' },
  { id: 'experience', show: true, menu: 'Experience' },
  { id: 'leadership', show: true, menu: 'Leadership' },
  { id: 'awards', show: true },
  { id: 'skills', show: true, menu: 'Skills' },
  { id: 'education', show: true, menu: 'Education' },
  { id: 'activity', show: true },
  { id: 'contact', show: true, menu: 'Contact' },
];
