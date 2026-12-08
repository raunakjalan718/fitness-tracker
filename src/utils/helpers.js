/**
 * General formatting, date, and utility helpers for FFL Fitness Tracker.
 */

export const formatDateISO = (dateInput = new Date()) => {
  const d = new Date(dateInput);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const getDaysAgoISO = (daysAgo = 0) => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return formatDateISO(d);
};

export const formatReadableDate = (isoDate) => {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-').map(Number);
  const dateObj = new Date(y, m - 1, d);
  return dateObj.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export const formatShortDate = (isoDate) => {
  if (!isoDate) return '';
  const [y, m, d] = isoDate.split('-').map(Number);
  const dateObj = new Date(y, m - 1, d);
  return dateObj.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
};

export const getTodayFormatted = () => {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
};

export const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

export const MOTIVATIONAL_QUOTES = [
  'Consistency beats intensity when intensity fades. Own today’s session.',
  'Fuel your training like an athlete, recover like a champion.',
  'Every logged rep and clean meal compounds into unstoppable progress.',
  'Push past yesterday’s ceiling—your future self is watching.',
  'Great athletes are built on tracked habits, smart nutrition, and deep sleep.',
];

export const getDailyMotivation = () => {
  const dayIndex = new Date().getDate() % MOTIVATIONAL_QUOTES.length;
  return MOTIVATIONAL_QUOTES[dayIndex];
};
