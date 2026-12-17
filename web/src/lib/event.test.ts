import { describe, expect, it } from 'vitest';
import { formatEventDate, getUpcomingEvent } from './event';

describe('formatEventDate', () => {
  it('als de start 19 november 2026 20:00 Nederlandse tijd is, dan "Donderdag 19 november, 20.00 uur"', () => {
    expect(formatEventDate('2026-11-19T19:00:00.000Z')).toBe('Donderdag 19 november, 20.00 uur');
  });

  it('als het zomertijd is, dan klopt de tijd ook', () => {
    expect(formatEventDate('2027-06-03T18:30:00.000Z')).toBe('Donderdag 3 juni, 20.30 uur');
  });
});

describe('getUpcomingEvent', () => {
  const event = (title: string, start: string, end?: string) => ({ title, start, end });
  // 16 december 2026, 12:00 Nederlandse tijd
  const now = new Date('2026-12-16T11:00:00.000Z');

  it('als er geen mededelingen zijn, dan null', () => {
    expect(getUpcomingEvent([], now)).toBeNull();
  });

  it('als een mededeling in de toekomst ligt, dan die', () => {
    const future = event('Kerstborrel', '2026-12-20T19:00:00.000Z');
    expect(getUpcomingEvent([future], now)).toBe(future);
  });

  it('als er meerdere in de toekomst liggen, dan de eerstvolgende', () => {
    const later = event('Nieuwjaarsborrel', '2027-01-08T19:00:00.000Z');
    const sooner = event('Kerstborrel', '2026-12-20T19:00:00.000Z');
    expect(getUpcomingEvent([later, sooner], now)).toBe(sooner);
  });

  it('als een mededeling zonder eindtijd vandaag is begonnen, dan staat hij er nog tot het eind van de dag', () => {
    const thisMorning = event('Koffieochtend', '2026-12-16T09:00:00.000Z');
    expect(getUpcomingEvent([thisMorning], now)).toBe(thisMorning);
    // 23:59 Dutch time, same day
    expect(getUpcomingEvent([thisMorning], new Date('2026-12-16T22:59:00.000Z'))).toBe(thisMorning);
  });

  it('als die dag voorbij is, dan niet meer', () => {
    const yesterday = event('Informatieavond', '2026-12-15T19:00:00.000Z');
    expect(getUpcomingEvent([yesterday], now)).toBeNull();
    // 00:00 Dutch time the next day
    const thisMorning = event('Koffieochtend', '2026-12-16T09:00:00.000Z');
    expect(getUpcomingEvent([thisMorning], new Date('2026-12-16T23:00:00.000Z'))).toBeNull();
  });

  it('als de eindtijd voorbij is, dan niet meer, ook al is het dezelfde dag', () => {
    const morning = event('Koffieochtend', '2026-12-16T08:00:00.000Z', '2026-12-16T10:00:00.000Z');
    expect(getUpcomingEvent([morning], now)).toBeNull();
  });
});
