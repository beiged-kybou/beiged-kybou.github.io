/**
 * WHAT THIS FILE DOES
 *   Asks GitHub for your public contributions of the past year and saves them in content/activity.json.
 *   GitHub runs this every night (see .github/workflows/publish.yml), so the calendar stays fresh.
 *
 * TO RUN IT YOURSELF
 *   PowerShell:  $env:GITHUB_TOKEN = gh auth token; npm run activity
 *   You never need to edit activity.json by hand.
 */
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { loadContent, ROOT } from './load-content.js';

const token = process.env.GITHUB_TOKEN;
if (!token) throw new Error('GITHUB_TOKEN is not set. See the top of tools/fetch-activity.js.');

const { links } = await loadContent();
const login = new URL(links.find((link) => link.label === 'GitHub').url).pathname.slice(1);

const response = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
  body: JSON.stringify({
    query: `query ($login: String!) { user(login: $login) { contributionsCollection { contributionCalendar {
      totalContributions weeks { contributionDays { date contributionCount } } } } } }`,
    variables: { login },
  }),
});
const { data, errors } = await response.json();
if (!data?.user) throw new Error(`GitHub did not return the calendar: ${JSON.stringify(errors ?? response.status)}`);

const calendar = data.user.contributionsCollection.contributionCalendar;
const days = calendar.weeks.flatMap((week) => week.contributionDays.map((day) => [day.date, day.contributionCount]));
await writeFile(
  path.join(ROOT, 'content', 'activity.json'),
  JSON.stringify({ login, until: days.at(-1)[0], total: calendar.totalContributions, days }) + '\n',
);
console.log(`Saved ${calendar.totalContributions} contributions up to ${days.at(-1)[0]}.`);
