/** WHAT THIS FILE DOES: on small screens the GitHub calendar is wider than the page. This shows its newest weeks first. */
export function showLatestWeeks(calendar) {
  if (calendar) calendar.scrollLeft = calendar.scrollWidth;
}
