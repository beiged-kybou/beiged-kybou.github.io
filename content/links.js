/**
 * WHAT THIS FILE IS
 *   The ways to reach you. Used at the top, in the contact section and on the printable CV.
 *
 * HOW TO CHANGE IT
 *   Copy a block, change the three values, and it appears everywhere.
 *   label  the text people click
 *   text   the readable address, used on the printable CV
 *   url    where it goes (use mailto: for email)
 *
 * ABOUT YOUR PHONE NUMBER
 *   It is left out on purpose: numbers on public pages get collected by spammers.
 *   To add it anyway: { label: 'Phone', text: '+880 ...', url: 'tel:+880...' }
 *   and remove the phone test in tests/pages.test.js.
 */
export default [
  {
    label: 'Email',
    text: 'mahmudulsakib3159@gmail.com',
    url: 'mailto:mahmudulsakib3159@gmail.com',
  },
  {
    label: 'GitHub',
    text: 'github.com/beiged-kybou',
    url: 'https://github.com/beiged-kybou',
  },
  {
    label: 'LinkedIn',
    text: 'linkedin.com/in/mahmudul-hasan-sakib-66b1683b4',
    url: 'https://www.linkedin.com/in/mahmudul-hasan-sakib-66b1683b4',
  },
];
