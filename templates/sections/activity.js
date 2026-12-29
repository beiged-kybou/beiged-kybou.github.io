/**
 * WHAT THIS FILE IS
 *   The GitHub calendar: a matrix of 7 days by about 53 weeks.
 *   Its numbers come from content/activity.json, which GitHub refreshes every night.
 */
import { html } from '../html.js';
import { section } from '../parts/section.js';

const number = (value) => value.toLocaleString('en-GB');
const longDate = (date) => new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const monthName = (date) => new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { month: 'short', timeZone: 'UTC' });
const weekday = (date) => new Date(`${date}T00:00:00Z`).getUTCDay();

/** 0 for a quiet day, then 1 to 4. */
const strength = (count) => (count === 0 ? 0 : count < 3 ? 1 : count < 8 ? 2 : count < 16 ? 3 : 4);

export function activity({ activity: data }) {
  if (!data) return '';
  const start = weekday(data.days[0][0]);
  const place = (index) => ({ x: Math.floor((index + start) / 7), y: (index + start) % 7 });
  const weeks = place(data.days.length - 1).x + 1;
  const active = data.days.filter(([, count]) => count > 0).length;

  // A month name above the first full week of each month.
  const months = data.days
    .map(([date], index) => ({ date, ...place(index) }))
    .filter(({ date, x }) => date.endsWith('-01') && x < weeks - 2);

  return section({
    id: 'activity',
    title: 'Activity on GitHub',
    text: `The past year, up to ${longDate(data.until)}.`,
    body: html`<p class="activity-summary">${number(data.total)} contributions on ${number(active)} days.</p>
<div class="calendar" data-calendar tabindex="0" role="region" aria-label="Contribution calendar, can be scrolled sideways">
<svg viewBox="0 0 ${weeks * 14} 118" width="${weeks * 14}" height="118" role="img" aria-label="Calendar of contributions per day. The totals are in the text above.">
${months.map(({ date, x }) => html`<text x="${x * 14}" y="11">${monthName(date)}</text>`)}
${data.days.map(([date, count], index) => {
  const { x, y } = place(index);
  return html`<circle cx="${x * 14 + 6}" cy="${y * 14 + 26}" r="${count ? 5.5 : 2}" class="day-${strength(count)}"><title>${longDate(date)}: ${count}</title></circle>`;
})}
</svg>
</div>`,
  });
}
