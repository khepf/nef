import React, { Component, Fragment } from 'react';

import '../App.css';
import AboutCards from './AboutCards';
import VideoEmbed from './VideoEmbed';

import aboutSection1pic from '../img/aboutSection1pic.jpg';

class AboutSections extends Component {
  render() {
    return (
      <Fragment>
        <section className="PageHero">
          <div className="PageHero-inner">
            <div className="PageHero-text">
              <p className="Eyebrow">About the foundation</p>
              <h1>
                Established in 2005 in honor of Lance Corporal Nicholas Erdy.
              </h1>
              <p className="PageHero-lead">
                The foundation raises funds for scholarships and contributes to
                organizations that provide much needed aid for our returning
                injured military and their families.
              </p>
            </div>
            <div className="PageHero-media PageHero-media--portrait">
              <img
                src={aboutSection1pic}
                alt="Lance Corporal Nick Erdy in combat gear"
              />
            </div>
          </div>
        </section>

        <section className="PageSection PageSection--alt">
          <div className="PageSection-inner">
            <h2 className="SectionHeading">About the Nick Erdy Foundation</h2>
            <VideoEmbed id="1U7c1k-ZOBQ" title="Nick Erdy Foundation" />
          </div>
        </section>

        <section className="PageSection">
          <div className="PageSection-inner">
            <h2 className="SectionHeading">
              NEF has proudly contributed more than $520,000 to the following:
            </h2>
            <AboutCards />
          </div>
        </section>
      </Fragment>
    );
  }
}

export default AboutSections;
