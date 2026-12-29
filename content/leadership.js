/**
 * WHAT THIS FILE IS
 *   Clubs, societies and communities. Newest first.
 *
 * HOW TO CHANGE IT
 *   Copy a block to add an organisation. Copy a line in `roles` to add a role you held there.
 *   role   what you were
 *   when   the years, or 'Current'
 *   note   optional: what you were responsible for
 */
export default {
  title: 'Leadership and community',
  organisations: [
    {
      name: 'IUT ACM Student Chapter',
      when: '2026 to 2027',
      roles: [{ role: 'Chair', when: 'Current' }],
    },
    {
      name: 'IUT Computer Society',
      when: '2023 to 2027',
      roles: [
        { role: 'Head of Event Management, competitive activities', when: 'Current' },
        { role: 'Executive, logistics', when: '2025 to 2026', note: 'Programming contest (IUPC) of the 12th IUT ICT Fest' },
        { role: 'Volunteer', when: '2023 to 2024' },
      ],
    },
    {
      name: 'IUT Debating Society',
      when: '2023 to 2027',
      roles: [
        { role: 'Head of Logistics', when: 'Current' },
        { role: 'Team lead, event management', when: '2025 to 2026' },
        { role: 'Sub-executive committee member', when: '2024 to 2025', note: 'Logistics for IUT IC 2025' },
        { role: 'Volunteer', when: '2023 to 2024', note: 'Logistics team for IUT IV 2023' },
      ],
    },
    {
      name: 'IUT Career and Business Society',
      when: '2023 to 2024',
      roles: [{ role: 'Volunteer', when: '2023 to 2024' }],
    },
    {
      name: 'Notre Dame Eco and Space Club',
      when: '2021 to 2022',
      roles: [{ role: 'Executive member', when: '2021 to 2022' }],
    },
    {
      name: 'Josephite Language and Reading Club',
      when: '2019 to 2020',
      roles: [{ role: 'Executive member', when: '2019 to 2020', note: 'Event head of the book-based quiz' }],
    },
    {
      name: 'Josephite Debating Club',
      when: '2018 to 2020',
      roles: [
        { role: 'General secretary', when: '2019 to 2020', note: 'In charge of people and logistics for JDC Eloquence 2019, an English debate tournament' },
        { role: 'Executive member', when: '2018 to 2019', note: 'Helped organise JDC Nationals, an inter-school Bangla debate competition' },
      ],
    },
  ],
};
