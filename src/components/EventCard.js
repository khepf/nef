import React from 'react';
import { Link } from 'react-router-dom';
import { formatEventDate, isUpcoming } from '../data/events';

/* An event teaser for the home page. Past dates read "Next date to be
   announced" until the date in src/data/events.js is updated. */
const EventCard = ({ event }) => {
  const upcoming = isUpcoming(event);
  return (
    <article className="EventCard">
      <img
        className="EventCard-photo"
        src={event.photo}
        alt={event.photoAlt}
        loading="lazy"
      />
      <div className="EventCard-body">
        <h3 className="EventCard-title">{event.name}</h3>
        <p className="EventCard-meta">
          <strong>
            {upcoming ? formatEventDate(event) : 'Next date to be announced'}
          </strong>
          <br />
          {event.venue}
        </p>
        <p className="EventCard-summary">{event.summary}</p>
        <Link to={event.path} className="btn btn-secondary EventCard-link">
          {upcoming ? 'Details & tickets' : 'Event details'}
        </Link>
      </div>
    </article>
  );
};

export default EventCard;
