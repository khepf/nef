import React from 'react';
import { formatEventDate } from '../data/events';

/* Key facts for an event (when, where, tickets) as a definition list. */
const EventFacts = ({ event }) => (
  <dl className="EventFacts">
    <div className="EventFacts-row">
      <dt>When</dt>
      <dd>
        {formatEventDate(event)}
        <br />
        {event.time}
      </dd>
    </div>
    <div className="EventFacts-row">
      <dt>Where</dt>
      <dd>
        <a href={event.venueUrl} target="_blank" rel="noopener noreferrer">
          {event.venue}
        </a>
        <br />
        {event.location}
        {event.phone && (
          <>
            <br />
            Tel:{' '}
            <a href={`tel:+1${event.phone.replace(/\D/g, '')}`}>
              {event.phone}
            </a>
          </>
        )}
      </dd>
    </div>
    <div className="EventFacts-row">
      <dt>Tickets</dt>
      <dd>
        {event.price}
        {event.includes && (
          <>
            <br />
            {event.includes}
          </>
        )}
      </dd>
    </div>
  </dl>
);

export default EventFacts;
