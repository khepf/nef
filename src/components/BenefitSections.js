import React, { Component, Fragment } from 'react';

import benefit3 from '../img/spinning.png';
import benefit5 from '../img/steiner.png';
import benefit6 from '../img/lima2.jpg';
import benefit7 from '../img/meijer.jpg';
import benefit8 from '../img/LMBCLogo.webp';
import benefit9 from '../img/ATIlogo.png';
import lmbc1 from '../img/lmbc1.jpg';
import lmbc2 from '../img/lmbc2.jpg';
import lmbc3 from '../img/lmbc3.jpg';

import '../App.css';
import Chevron from './Chevron';
import LogoGrid from './LogoGrid';
import TicketCard from './TicketCard';
import EventHero from './EventHero';
import { benefit } from '../data/events';

class BenefitSections extends Component {
  // Carousel state and image list at the top
  state = {
    currentImageIndex: 0,
  };

  imageList = [lmbc1, lmbc2, lmbc3];

  prevImage = () => {
    this.setState((prevState) => ({
      currentImageIndex:
        (prevState.currentImageIndex + this.imageList.length - 1) %
        this.imageList.length,
    }));
  };

  nextImage = () => {
    this.setState((prevState) => ({
      currentImageIndex:
        (prevState.currentImageIndex + 1) % this.imageList.length,
    }));
  };

  render() {
    const { currentImageIndex } = this.state;
    const currentImage = this.imageList[currentImageIndex];

    return (
      <Fragment>
        <EventHero event={benefit} hidePhotoOnMobile>
          <a href="#tickets" className="btn btn-primary">
            Get tickets
          </a>
        </EventHero>

        <section className="PageSection">
          <div className="PageSection-inner Split">
            <div className="Split-media">
              <div className="Carousel">
                <img
                  src={currentImage}
                  alt={`Little Miami Brewing Company event space, ${
                    currentImageIndex + 1
                  } of ${this.imageList.length}`}
                  className="Carousel-image"
                />
                <button
                  type="button"
                  className="Carousel-button Carousel-button--prev"
                  onClick={this.prevImage}
                  aria-label="Previous image"
                >
                  <Chevron direction="left" />
                </button>
                <button
                  type="button"
                  className="Carousel-button Carousel-button--next"
                  onClick={this.nextImage}
                  aria-label="Next image"
                >
                  <Chevron direction="right" />
                </button>
              </div>
              <div className="carousel-indicator" aria-live="polite">
                {currentImageIndex + 1} / {this.imageList.length}
              </div>
            </div>
            <div className="Split-text">
              <p className="lead">WE HAVE SOME BIG NEWS!!</p>
              <p className="lead">WE'RE MOVING!!</p>
              <p className="lead">
                The Nick Erdy Foundation has been truly blessed to celebrate
                many milestones with the Wolfer family at Norlyn Manor. We are
                incredibly grateful for their support over the last 20 years,
                and wish them all the best in their new ventures as they step
                away from the event center. This year will also bring a change
                in our catering partner, Brian Kutcher of Texas Roadhouse. He
                has been a huge part of our success over the last 2 decades and
                his partnership will be truly missed. "Thank you" to both of
                these supporters does not seem nearly enough for all they have
                done for us.
              </p>
              <p className="lead">
                But as they say, when one door closes, another opens! We are so
                excited to partner with{' '}
                <a
                  href="https://littlemiamibrewing.com/event-center/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Little Miami Brewing Company
                </a>{' '}
                in Milford for our 21st annual Nick Erdy Foundation Dinner,
                Dance and Auction! It will be held on February 20th, 2027 from
                5:30-10:30pm and we can't wait to begin making new memories
                here! You can expect the same great celebration with an open bar
                followed by live and silent auctions, dinner, dancing,
                Split-the-Pot, raffles and so much more! Continue to check back
                for more updates to this year's event as we navigate this
                transition, and thank you for your continued support of The Nick
                Erdy Foundation!
              </p>
            </div>
          </div>
        </section>

        {/* https://www.paypal.com/cgi-bin/webscr?cmd=_button-management&flowloggingId=f645170b9b9e7 */}
        <section className="PageSection PageSection--alt" id="tickets">
          <div className="PageSection-inner">
            <h2 className="SectionHeading">Tickets</h2>
            <div className="SectionIntro">
              <p className="lead">
                <b>Note:</b> The Individual tickets after Feb 1 (If Available)
                are $125 / person and Table of 10 Reservation after Feb 1 (If
                Available) is $1,250 / table
              </p>
            </div>
            {/* Earlier button IDs: individual 5LTPXCEWRNELN, table TJ6PHQ52DWUQW */}
            <div className="TicketGrid">
              <TicketCard
                badge="LIMITED SEATING AVAILABLE"
                title="Individual Ticket"
                price="$110"
                priceSuffix="/person"
                buttonId="JMK3F88JP645U"
                options={[
                  {
                    label: 'Number of Attendees',
                    type: 'select',
                    choices: [
                      { value: '1 Person', text: '1 Person $110.00 USD' },
                      { value: '2 People', text: '2 People $220.00 USD' },
                      { value: '3 People', text: '3 People $330.00 USD' },
                      { value: '4 People', text: '4 People $440.00 USD' },
                      { value: '5 People', text: '5 People $550.00 USD' },
                      { value: '6 People', text: '6 People $660.00 USD' },
                      { value: '7 People', text: '7 People $770.00 USD' },
                    ],
                  },
                  { label: 'Attendee Names', type: 'text' },
                ]}
              />
              <TicketCard
                title="Table Reservation (seats up to 10)"
                price="$1,100"
                priceSuffix="/table"
                buttonId="LJGHBCWK4BJQW"
                options={[
                  {
                    label: 'Number of Tables',
                    type: 'select',
                    choices: [
                      { value: '1 Table', text: '1 Table $1,100.00 USD' },
                      { value: '2 Tables', text: '2 Tables $2,200.00 USD' },
                      { value: '3 Tables', text: '3 Tables $3,300.00 USD' },
                      { value: '4 Tables', text: '4 Tables $4,400.00 USD' },
                    ],
                  },
                  { label: 'Attendee Names', type: 'text' },
                ]}
              />
            </div>
          </div>
        </section>

        <section className="PageSection">
          <div className="PageSection-inner">
            <h2 className="SectionHeading">Our sponsors</h2>
            <div className="SectionIntro">
              <p className="lead">
                "A huge, "Thank You" goes out to all of our donors, sponsors,
                volunteers and attendees! Without you this night would never be
                possible!!"
              </p>
            </div>
            <LogoGrid
              label="Benefit sponsors"
              logos={[
                { src: benefit3, name: 'Spinning Wheel Audio Productions' },
                { src: benefit5, name: 'Steiner Auctions' },
                { src: benefit7, name: 'Meijer' },
                { src: benefit8, name: 'Little Miami Brewing Company' },
                { src: benefit9, name: 'All the Ingredients' },
              ]}
            />
          </div>
        </section>

        <section className="PageSection PageSection--alt">
          <div className="PageSection-inner Split">
            <div className="Split-media">
              <img
                src={benefit6}
                alt="Eyes of Freedom memorial painting of three Marines from Lima Company 3/25"
                className="Benefit6pic"
              />
            </div>
            <div className="Split-text">
              <h2>
                Attention: The memorial will again be on display this year !!
              </h2>
              <p className="lead">
                The Eyes of Freedom was created as a result of a vision of an
                Ohio artist, in which she saw the finished memorial and felt she
                was being asked to create it.
              </p>
              <p className="lead">
                With the help of the families of the fallen and the returned
                Marines of L3/25, the work was created and unveiled in the Ohio
                State House Rotunda in 2008, as the vision foretold.
              </p>
              <p className="lead">
                Although the paintings in this Memorial specifically depict the
                23 fallen Marines from Lima 3/25, it has become much more: a
                Remembrance of Spirit and Choice for all who have answered the
                call of service.
              </p>
              <p className="lead">
                Behind each portrait we feel the hearts and spirits of the
                thousands of men and women who have served, fought and died for
                their country, in every branch of the armed forces. Visit{' '}
                <a
                  href="https://www.limacompanymemorial.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Lima Company Memorial
                </a>{' '}
                for more info.
              </p>
            </div>
          </div>
        </section>
      </Fragment>
    );
  }
}

export default BenefitSections;
