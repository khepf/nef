import React, { Component, Fragment } from 'react';

import hwlogo from '../img/HWLogo.webp';
import golf2026 from '../img/2026Golf.pdf';

import '../App.css';
import TicketCard from './TicketCard';
import EventHero from './EventHero';
import { golf } from '../data/events';

class GolfSections extends Component {
  render() {
    return (
      <Fragment>
        <EventHero event={golf}>
          <a href="#tickets" className="btn btn-primary">
            Register &amp; pay
          </a>
          <a
            href={golf2026}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-secondary"
          >
            Golf Outing Registration Form (PDF)
          </a>
        </EventHero>

        <section className="PageSection">
          <div className="PageSection-inner Split Split--aside">
            <div className="Split-text">
              <p className="lead">
                The 21st Annual 2027 Nick Erdy Foundation Golf Outing will be
                held on May 29th, 2027 at the Hickory Woods Golf Course in
                Loveland. Registration is from 12 to 1pm with a shotgun start at
                1:30 pm. Cost of ticket also includes dinner and Two (2) drink
                tickets.
              </p>
              <p className="lead">
                Awards and prizes for 1st place, longest drive, closest to the
                pin and longest putt.
              </p>
              <p className="lead">
                Checks can be mailed to address below or payment can now be made
                via PayPal. PayPal is fast, convenient and you don't need a
                PayPal account to use this method of payment. Let us know if you
                have any questions.
              </p>
              <p className="lead">
                It is the goal of this foundation to continue these works for
                many years to come. Through the generosity of so many wonderful
                people, both here at home, and all over the United States, we
                can continue to help others while keeping Nick's memory alive.
              </p>
            </div>
            <aside className="InfoCard">
              <h2 className="InfoCard-title">Additional Info</h2>
              <div>
                <img src={hwlogo} alt="Hickory Woods Golf Course" />
              </div>
              <div className="DeerTrackTextDiv2023">
                <a
                  href="https://www.hickorywoods.com/directions/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Directions to course
                </a>
              </div>
              <p>1240 Hickory Woods Drive</p>
              <p>Loveland, OH 45140</p>
              <p>Tel: 513-575-3900</p>
            </aside>
          </div>
        </section>

        <section className="PageSection PageSection--alt" id="tickets">
          <div className="PageSection-inner">
            <h2 className="SectionHeading">Tickets &amp; sponsorships</h2>
            <div className="TicketGrid">
              <TicketCard
                title="Individual Golfer"
                price="$110"
                buttonId="NE45WCBV2QV3A"
                options={[{ label: 'Full Name of Golfer', type: 'text' }]}
              />
              <TicketCard
                title="Golf Outing Foursome"
                price="$440"
                buttonId="L9S82MYNLH94S"
                options={[
                  {
                    label: 'Please List Names of All Golfers',
                    paypalName: 'Please list names of all golfers',
                    type: 'text',
                  },
                ]}
              />
              <TicketCard
                title="Individual Dinner"
                price="$20"
                buttonId="H37SKV5K33FZL"
                options={[
                  { label: 'Reservation Without the Golf', type: 'text' },
                ]}
              />
              <TicketCard
                title="1 Hole Sponsorship"
                price="$100"
                buttonId="ZVTVFJNSKM7S2"
                currency={null}
                target="_top"
                buttonLabel="Donate"
                variant="secondary"
              >
                <p>a fun way to donate!</p>
              </TicketCard>
              {/*
                Past sponsorship tiers (PayPal donate buttons), kept for reference.
                They post to https://www.paypal.com/donate with only a
                hosted_button_id, so they would need a small change to PaypalForm
                before being turned back on:
                  Silver   - $440  P9HE69JMEDJEC
                    Golf Outing Foursome + 4 Mulligans
                  Gold     - $480  AC4TFCB2VHK38
                    Golf Outing Foursome + 4 Mulligans
                    + 4 entries in the "split the pot" putting contest
                  Platinum - $520  35FM3N8SCKMPY
                    Golf Outing Foursome + 4 Mulligans
                    + 4 entries in the "split the pot" putting contest
                    + Team entry for all game/contest holes
                Each also said: "make sure to list all 4 golfers on the donate
                screen". The original markup is in git history (before Phase 3).
              */}
            </div>
          </div>
        </section>
      </Fragment>
    );
  }
}

export default GolfSections;
