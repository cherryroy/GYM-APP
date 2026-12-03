// Dates are stored as YYYY-MM-DD in the phone's own local time zone.
export function localDateStr(d: Date = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// Parse a stored YYYY-MM-DD as a local calendar date (avoids the UTC off-by-one).
export function parseLocalDate(s: string): Date {
  const [y, m, d] = s.split('T')[0].split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 12);
}
