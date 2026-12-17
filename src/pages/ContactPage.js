import React, { Component } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../App.css';
import FacebookIcon from '../components/FacebookIcon';
import homeSection1pic from '../img/homeSection1pic.jpg';

const CONTACT_FORM_URL =
  'https://docs.google.com/forms/d/1SvMZjgUEbKHQXzh2dMh5fm3Df_FhCbMN8jVZ7b1dCTY';
const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61570809597902';

class Contact extends Component {
  render() {
    return (
      <div className="Contact">
        <Navbar />
        <section className="PageSection">
          <div className="PageSection-inner Split">
            <div className="Split-text">
              <h1>Contact Us</h1>
              <p className="lead">
                Feel free to reach out to us via email or phone. We will accept
                donations to the silent auction year round and your monetary
                donations via PayPal are always appreciated.
              </p>

              <h2 className="ContactHeading">Foundation Information</h2>
              <ul className="ContactGrid">
                <li className="ContactCard">
                  <p className="ContactCard-label">Phone</p>
                  <a href="tel:+15132005797">(513) 200-5797</a>
                </li>
                <li className="ContactCard">
                  <p className="ContactCard-label">Address</p>
                  <address>
                    8281 SR 134
                    <br />
                    Lynchburg, OH 45142
                  </address>
                </li>
                <li className="ContactCard">
                  <p className="ContactCard-label">Online</p>
                  <a
                    href={CONTACT_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Contact Form
                  </a>
                </li>
                <li className="ContactCard">
                  <p className="ContactCard-label">Social</p>
                  <a
                    className="btn btn-secondary ContactFacebook"
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FacebookIcon size={20} />
                    Check us out on Facebook
                  </a>
                </li>
              </ul>
              <p className="ContactEin">501(c)(3) #51-0619676</p>
            </div>
            <div className="Split-media">
              <img
                src={homeSection1pic}
                alt="Collage of Nick Erdy with his fellow Marines and family"
              />
            </div>
          </div>
        </section>
        <Footer />
      </div>
    );
  }
}

export default Contact;
