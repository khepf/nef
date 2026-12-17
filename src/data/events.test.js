import { eventDate, formatEventDate, isUpcoming } from './events';

const event = { date: '2027-02-20' };

it('parses the date as a local calendar day, not UTC', () => {
  const d = eventDate(event);
  expect(d.getFullYear()).toBe(2027);
  expect(d.getMonth()).toBe(1); // February
  expect(d.getDate()).toBe(20);
});

it('formats the date with the weekday', () => {
  expect(formatEventDate(event)).toBe('Saturday, February 20, 2027');
});

it('treats the event as upcoming through the end of its own day', () => {
  expect(isUpcoming(event, new Date(2027, 1, 19, 23, 0))).toBe(true);
  expect(isUpcoming(event, new Date(2027, 1, 20, 21, 0))).toBe(true);
  expect(isUpcoming(event, new Date(2027, 1, 21, 0, 1))).toBe(false);
});
