import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import HomeBioSection from '../components/HomeBioSection';
import Footer from '../components/Footer';
import EventCard from '../components/EventCard';
import LogoGrid from '../components/LogoGrid';
import { partners } from '../components/AboutCards';
import { events } from '../data/events';
import logo from '../img/neflogo20.png';
import '../App.css';

const stats = [
  { value: '$520,000+', label: 'contributed to schools and organizations' },
  { value: '2005', label: "established in Nick's honor" },
  {
    value: String(partners.length),
    label: 'schools and organizations supported',
  },
];

const HomePage = () => (
  <div className="Home">
    <Navbar />

    <section className="PageHero PageHero--home">
      <div className="PageHero-inner">
        <div className="PageHero-text">
          <p className="Eyebrow">The Nick Erdy Foundation</p>
          <h1>Established in 2005 in honor of Lance Corporal Nicholas Erdy.</h1>
          <p className="PageHero-lead">
            The foundation raises funds for scholarships and contributes to
            organizations that provide much needed aid for our returning injured
            military and their families.
          </p>
          <div className="PageHero-actions">
            <Link to="/donate" className="btn btn-primary">
              Donate
            </Link>
            <a href="#events" className="btn btn-outline-secondary">
              Our events
            </a>
          </div>
        </div>
        <div className="PageHero-media PageHero-media--logo">
          <img
            src={logo}
            alt="20 Years: Lcpl Nicholas B. Erdy, K.I.A. May 11, 2005. Never Forget."
          />
        </div>
      </div>
    </section>

    <section className="ImpactBar" aria-label="Our impact">
      <ul className="ImpactBar-list">
        {stats.map((stat) => (
          <li key={stat.label} className="ImpactBar-item">
            <span className="ImpactBar-value">{stat.value}</span>
            <span className="ImpactBar-label">{stat.label}</span>
          </li>
        ))}
      </ul>
    </section>

    <section className="PageSection" id="events">
      <div className="PageSection-inner">
        <h2 className="SectionHeading">Annual events</h2>
        <div className="EventGrid">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </section>

    <section className="PageSection PageSection--alt">
      <HomeBioSection />
    </section>

    <section className="PageSection">
      <div className="PageSection-inner">
        <h2 className="SectionHeading">Organizations we support</h2>
        <LogoGrid logos={partners} label="Organizations we support" />
        <p className="SectionMore">
          <Link to="/about">Learn more about our work</Link>
        </p>
      </div>
    </section>

    <Footer />
  </div>
);

export default HomePage;
