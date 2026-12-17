import React from 'react';
import EventFacts from './EventFacts';

/*
 * Top of an event page: name, title, key facts, actions and a photo.
 * Pass action links as children. Set hidePhotoOnMobile when the page
 * shows the same photo again just below the hero.
 */
const EventHero = ({ event, hidePhotoOnMobile, children }) => (
  <section
    className={
      'PageHero PageHero--event' +
      (hidePhotoOnMobile ? ' PageHero--mediaDesktopOnly' : '')
    }
  >
    <div className="PageHero-inner">
      <div className="PageHero-text">
        <p className="Eyebrow">{event.name}</p>
        <h1>{event.title}</h1>
        <EventFacts event={event} />
        {children && <div className="PageHero-actions">{children}</div>}
      </div>
      <div className="PageHero-media">
        <img src={event.photo} alt={event.photoAlt} />
      </div>
    </div>
  </section>
);

export default EventHero;
