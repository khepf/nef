import React, { Component } from 'react';
import { Link } from 'react-router-dom';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../App.css';

import homeSection3pic from '../img/aboutne.png';
import PaypalForm from '../components/PaypalForm';

class Donate extends Component {
  render() {
    return (
      <div className="Donate">
        <Navbar />
        <section className="PageSection">
          <div className="PageSection-inner Split">
            <div className="Split-text">
              <h1>Donate</h1>
              <p className="lead">
                Feel free to reach out to us via email or phone. We will accept
                donations to the silent auction year round and your monetary
                donations via PayPal are always appreciated. For more
                information about silent auction donations used at our benefit,
                please go to the <Link to="/benefit">Benefit page</Link>.
              </p>
              <p className="lead">
                All Donations will receive acknowledgement at our benefit dinner
                and as always, all donations are tax deductible as stated by IRS
                code.
              </p>
              <p className="lead">
                The Donate button below will allow monetary donations of any
                size. Thank you for supporting our foundation!
              </p>
              <div className="DonateCard">
                <PaypalForm
                  buttonId="QFYR35PYBUXJJ"
                  currency={null}
                  target="_top"
                  buttonLabel="Donate"
                />
                <p className="DonateCard-ein">501(c)(3) #51-0619676</p>
              </div>
            </div>
            <div className="Split-media Split-media--portrait">
              <img
                src={homeSection3pic}
                alt="Pencil portrait of Lance Corporal Nicholas Erdy in dress blues"
              />
            </div>
          </div>
        </section>

        <Footer />
      </div>
    );
  }
}

export default Donate;
