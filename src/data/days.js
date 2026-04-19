export const DAYS = [
  { key: 'mon', label: 'Mon', long: 'Monday',    color: 'var(--mon-mon)' },
  { key: 'tue', label: 'Tue', long: 'Tuesday',   color: 'var(--mon-tue)' },
  { key: 'wed', label: 'Wed', long: 'Wednesday', color: 'var(--mon-wed)' },
  { key: 'thu', label: 'Thu', long: 'Thursday',  color: 'var(--mon-thu)' },
  { key: 'fri', label: 'Fri', long: 'Friday',    color: 'var(--mon-fri)' },
  { key: 'sat', label: 'Sat', long: 'Saturday',  color: 'var(--mon-sat)' },
  { key: 'sun', label: 'Sun', long: 'Sunday',    color: 'var(--mon-sun)' },
];

export const dayIndexFromJs = (jsDay) => (jsDay + 6) % 7;
