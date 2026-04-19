export const uid = () => Math.random().toString(36).slice(2, 10);

export function fmtDue(iso) {
  if (!iso) return null;
  const d = new Date(iso);
  const now = new Date();
  const diffMs = d.getTime() - now.getTime();
  const diffH = diffMs / 3600000;
  const sameDay = d.toDateString() === now.toDateString();
  const tom = new Date(now);
  tom.setDate(now.getDate() + 1);
  const isTom = d.toDateString() === tom.toDateString();
  const timePart = d
    .toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
    .toLowerCase()
    .replace(' ', '');

  let label;
  if (sameDay) label = `Today ${timePart}`;
  else if (isTom) label = `Tomorrow ${timePart}`;
  else if (diffH > -24 && diffH < 0) label = `Yesterday ${timePart}`;
  else label = `${d.toLocaleDateString([], { month: 'short', day: 'numeric' })} ${timePart}`;

  let tone = 'normal';
  if (diffH < 0) tone = 'overdue';
  else if (diffH < 6) tone = 'soon';
  return { label, tone };
}

export function toLocalInput(iso) {
  if (!iso) return { d: '', t: '' };
  const d = new Date(iso);
  const pad = (n) => String(n).padStart(2, '0');
  return {
    d: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`,
    t: `${pad(d.getHours())}:${pad(d.getMinutes())}`,
  };
}

export function fromLocalInput(dStr, tStr) {
  if (!dStr) return null;
  const [y, m, da] = dStr.split('-').map(Number);
  const [h, mi] = (tStr || '09:00').split(':').map(Number);
  return new Date(y, m - 1, da, h, mi).toISOString();
}
