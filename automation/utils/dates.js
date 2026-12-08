/** Local calendar date (yyyy-mm-dd) offset by whole days from today. */
export function localIsoDate(offsetDays = 0, now = new Date()) {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offsetDays);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Replace {yesterday}, {today} and {tomorrow} with local yyyy-mm-dd dates. */
export function fillDates(value) {
  if (typeof value !== 'string') return value;
  return value
    .replaceAll('{yesterday}', localIsoDate(-1))
    .replaceAll('{today}', localIsoDate(0))
    .replaceAll('{tomorrow}', localIsoDate(1));
}
