import React from 'react';
import { Link } from 'react-router-dom';
import FacebookIcon from './FacebookIcon';

const CONTACT_FORM_URL =
  'https://docs.google.com/forms/d/1SvMZjgUEbKHQXzh2dMh5fm3Df_FhCbMN8jVZ7b1dCTY';
const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61570809597902';

const Footer = () => (
  <footer className="SiteFooter">
    <div className="SiteFooter-inner">
      <div className="SiteFooter-col">
        <p className="SiteFooter-name">The Nick Erdy Foundation</p>
        <p>501(c)(3) #51-0619676</p>
        <Link to="/donate" className="btn btn-primary SiteFooter-donate">
          Donate
        </Link>
      </div>

      <div className="SiteFooter-col">
        <h2 className="SiteFooter-heading">Contact</h2>
        <address>
          8281 SR 134
          <br />
          Lynchburg, OH 45142
        </address>
        <p>
          <a href="tel:+15132005797">(513) 200-5797</a>
        </p>
        <p>
          <a href={CONTACT_FORM_URL} target="_blank" rel="noopener noreferrer">
            Contact Form
          </a>
        </p>
      </div>

      <div className="SiteFooter-col">
        <h2 className="SiteFooter-heading">Explore</h2>
        <ul className="SiteFooter-links">
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/benefit">Benefit</Link>
          </li>
          <li>
            <Link to="/golf">Golf Outing</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
      </div>

      <div className="SiteFooter-col">
        <h2 className="SiteFooter-heading">Follow</h2>
        <a
          href={FACEBOOK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="SiteFooter-social"
        >
          <FacebookIcon size={22} />
          <span>Facebook</span>
        </a>
      </div>
    </div>
    <p className="SiteFooter-legal">
      &copy; {new Date().getFullYear()} Nick Erdy Foundation | All Rights
      Reserved
    </p>
  </footer>
);

export default Footer;
