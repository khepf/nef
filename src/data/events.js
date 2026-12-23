/*
 * The foundation's two annual events. Update these each year: the home page
 * event cards and the facts panel at the top of each event page read from
 * here. (The longer story text still lives in BenefitSections.js and
 * GolfSections.js.)
 *
 * date: 'YYYY-MM-DD'. Once it has passed, the home page card shows
 * "Next date to be announced" instead of the old date.
 */
import benefitPhoto from '../img/lmbc1.jpg';
import golfPhoto from '../img/HWMarine.webp';

export const benefit = {
  id: 'benefit',
  path: '/benefit',
  name: 'Annual Benefit',
  title: '21st Annual Nick Erdy Foundation Dinner, Dance and Auction',
  date: '2027-02-20',
  time: '5:30–10:30 pm',
  venue: 'Little Miami Brewing Company',
  venueUrl: 'https://littlemiamibrewing.com/event-center/',
  location: 'Milford, OH',
  price: 'From $110 per person',
  summary:
    'An open bar followed by live and silent auctions, dinner, dancing, Split-the-Pot, raffles and so much more!',
  photo: benefitPhoto,
  photoAlt: 'Little Miami Brewing Company event space',
};

export const golf = {
  id: 'golf',
  path: '/golf',
  name: 'Golf Outing',
  title: '21st Annual 2027 Nick Erdy Foundation Golf Outing',
  date: '2027-05-29',
  time: 'Registration 12–1 pm · Shotgun start 1:30 pm',
  venue: 'Hickory Woods Golf Course',
  venueUrl: 'https://www.hickorywoods.com/directions/',
  location: '1240 Hickory Woods Drive, Loveland, OH 45140',
  phone: '513-575-3900',
  price: '$110 per golfer',
  includes: 'Includes dinner and two drink tickets',
  summary:
    'Awards and prizes for 1st place, longest drive, closest to the pin and longest putt.',
  photo: golfPhoto,
  photoAlt:
    'Marine veteran in dress uniform holding the flag on the green at Hickory Woods',
};

export const events = [benefit, golf];

/* Parse 'YYYY-MM-DD' as a local date (new Date('2027-02-20') would be UTC
   midnight, which is the previous evening in Ohio). */
export const eventDate = (event) => {
  const [y, m, d] = event.date.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const formatEventDate = (event) =>
  eventDate(event).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

export const isUpcoming = (event, today = new Date()) => {
  const start = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );
  return eventDate(event) >= start;
};
