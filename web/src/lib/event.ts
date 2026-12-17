// Events are stored in UTC; visitors and editors think in Dutch time
const TIME_ZONE = 'Europe/Amsterdam';

const dayFormat = new Intl.DateTimeFormat('nl-NL', {
  timeZone: TIME_ZONE,
  weekday: 'long',
  day: 'numeric',
  month: 'long',
});
const timeFormat = new Intl.DateTimeFormat('nl-NL', {
  timeZone: TIME_ZONE,
  hour: '2-digit',
  minute: '2-digit',
});

// "Donderdag 19 november, 20.00 uur"
export function formatEventDate(start: string): string {
  const date = new Date(start);
  const day = dayFormat.format(date);
  const time = timeFormat.format(date).replace(':', '.');
  return `${day.charAt(0).toUpperCase()}${day.slice(1)}, ${time} uur`;
}

// "2026-11-19": calendar date in Dutch time, sortable as a string
const dateKey = new Intl.DateTimeFormat('en-CA', {
  timeZone: TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

interface EventTiming {
  start: string;
  end?: string | null;
}

// Without an end time an event stays visible for the rest of its (Dutch) day
function isStillRelevant(event: EventTiming, now: Date): boolean {
  if (event.end) return now < new Date(event.end);
  return dateKey.format(now) <= dateKey.format(new Date(event.start));
}

export function getUpcomingEvent<T extends EventTiming>(events: T[], now: Date): T | null {
  const upcoming = events
    .filter((event) => isStillRelevant(event, now))
    .sort((a, b) => a.start.localeCompare(b.start));
  return upcoming[0] ?? null;
}
