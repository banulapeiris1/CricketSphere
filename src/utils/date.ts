const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})/;

// "2027-10-02" or "2027-10-02T10:30:00" -> "2 Oct 2027". Other text is returned
// unchanged, because the API sometimes sends dates such as "Nov 21".
export function formatDate(value: string | undefined): string {
  if (!value) return '';
  const m = ISO_DATE.exec(value);
  if (!m) return value;
  const month = MONTHS[Number(m[2]) - 1];
  return month ? `${Number(m[3])} ${month} ${m[1]}` : value;
}

export function formatDateRange(start: string | undefined, end: string | undefined): string {
  const from = formatDate(start);
  const to = formatDate(end);
  if (from && to) return `${from} – ${to}`;
  return from || to;
}

// "10:42" for the "Last updated" label.
export function formatTime(epochMs: number): string {
  const d = new Date(epochMs);
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}
