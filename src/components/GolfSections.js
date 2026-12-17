import React, { Component, Fragment } from 'react';

import hwlogo from '../img/HWLogo.webp';
import hwmarine from '../img/HWMarine.webp';
import golf2026 from '../img/2026Golf.pdf';

import '../App.css';
import { FoundationInfoSection } from './FoundationInfoSection';

class GolfSections extends Component {
  render() {
    return (
      <Fragment>
        <section className="GolfSection1">
          <div className="GolfSection1-1">
            <h3>20th Annual 2026 Nick Erdy Foundation Golf Outing</h3>
            <p className="lead">
              will be held on May 30th, 2026 at the Hickory Woods Golf Course in
              Loveland. Registration is from 12 to 1pm with a shotgun start at
              1:30 pm. Cost of ticket also includes dinner and Two (2) drink
              tickets.
            </p>
            <p className="lead">
              Awards and prizes for 1st place, longest drive, closest to the pin
              and longest putt.
            </p>
            <p className="lead">
              Checks can be mailed to address below or payment can now be made
              via PayPal. PayPal is fast, convenient and you don't need a PayPal
              account to use this method of payment. Let us know if you have any
              questions.
            </p>
            <p className="lead">
              It is the goal of this foundation to continue these works for many
              years to come. Through the generosity of so many wonderful people,
              both here at home, and all over the United States, we can continue
              to help others while keeping Nick's memory alive.
            </p>
          </div>
          <div className="GolfSection1-2">
            <img src={hwmarine} alt="Golf 1" className="Golf1pic" />
            <h3>Additional Info</h3>
            <div>
              <img src={hwlogo} alt="" />
            </div>
            <div className="DeerTrackTextDiv2023">
              <a href={golf2026} target="_blank" rel="noopener noreferrer">
                Golf Outing Registration Form
              </a>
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
          </div>
        </section>
        <section className="GolfSection2">
          <div className="GolfSection2-1 tester">
            <h3>Individual Golfer - $110</h3>
            {/* <div className="sold-out-overlay">
              <p>Sold Out</p>
            </div> */}
            <form
              action="https://www.paypal.com/cgi-bin/webscr"
              method="post"
              target="_blank"
              align="center"
              className="formIndividual"
              // style={{ pointerEvents: 'none', opacity: 0.5 }}
            >
              <input type="hidden" name="cmd" value="_s-xclick" />
              <input
                type="hidden"
                name="hosted_button_id"
                value="NE45WCBV2QV3A"
              />
              <table>
                <tr>
                  <td>
                    <input
                      type="hidden"
                      name="on0"
                      value="Full Name of Golfer"
                    />
                    Full Name of Golfer
                  </td>
                </tr>
                <tr>
                  <td>
                    <input type="text" name="os0" maxLength="200" />
                  </td>
                </tr>
              </table>
              <input type="hidden" name="currency_code" value="USD" />
              <input
                type="image"
                src="https://www.paypalobjects.com/en_US/i/btn/btn_cart_LG.gif"
                border="0"
                name="submit"
                title="PayPal - The safer, easier way to pay online!"
                alt="Add to Cart"
              />
            </form>
          </div>

          <div className="GolfSection2-2 tester">
            <h3>Golf Outing Foursome - $440</h3>
            {/* <div className="sold-out-overlay">
              <p>Sold Out</p>
            </div> */}
            <form
              action="https://www.paypal.com/cgi-bin/webscr"
              method="post"
              target="_blank"
              className="formIndividual"
              // style={{ pointerEvents: 'none', opacity: 0.5 }}
            >
              <input type="hidden" name="cmd" value="_s-xclick" />
              <input
                type="hidden"
                name="hosted_button_id"
                value="L9S82MYNLH94S"
              />
              <table>
                <tr>
                  <td>
                    <input
                      type="hidden"
                      name="on0"
                      value="Please list names of all golfers"
                    />
                    Please List Names of All Golfers
                  </td>
                </tr>
                <tr>
                  <td>
                    <input type="text" name="os0" maxLength="200" />
                  </td>
                </tr>
              </table>
              <input type="hidden" name="currency_code" value="USD" />
              <input
                type="image"
                src="https://www.paypalobjects.com/en_US/i/btn/btn_cart_LG.gif"
                border="0"
                name="submit"
                title="PayPal - The safer, easier way to pay online!"
                alt="Add to Cart"
              />
            </form>
          </div>

          {/* <div className='GolfSection2-2 tester'>
            <h3>Silver - $440</h3>
            <h4>Golf Outing Foursome + 4 Mulligans</h4>
            <p className='lead'>
              make sure to list all 4 golfers on the donate screen
            </p>
            <form
              action='https://www.paypal.com/donate'
              method='post'
              target='_top'
            >
              <input
                type='hidden'
                name='hosted_button_id'
                value='P9HE69JMEDJEC'
              />
              <input
                type='image'
                src='https://www.paypalobjects.com/en_US/i/btn/btn_donateCC_LG.gif'
                border='0'
                name='submit'
                title='PayPal - The safer, easier way to pay online!'
                alt='Donate with PayPal button'
              />
              <img
                alt=''
                border='0'
                src='https://www.paypal.com/en_US/i/scr/pixel.gif'
                width='1'
                height='1'
              />
            </form>
          </div> */}
          {/* <div className='GolfSection2-2 tester'>
            <h3>Gold - $480</h3>
            <h4>Golf Outing Foursome + 4 Mulligans</h4>
            <h4>+ 4 entries in the “split the pot” putting contest</h4>
            <p className='lead'>
              make sure to list all 4 golfers on the donate screen
            </p>
            <form
              action='https://www.paypal.com/donate'
              method='post'
              target='_top'
            >
              <input
                type='hidden'
                name='hosted_button_id'
                value='AC4TFCB2VHK38'
              />
              <input
                type='image'
                src='https://www.paypalobjects.com/en_US/i/btn/btn_donateCC_LG.gif'
                border='0'
                name='submit'
                title='PayPal - The safer, easier way to pay online!'
                alt='Donate with PayPal button'
              />
              <img
                alt=''
                border='0'
                src='https://www.paypal.com/en_US/i/scr/pixel.gif'
                width='1'
                height='1'
              />
            </form>
          </div> */}
          {/* <div className='GolfSection2-2 tester'>
            <h3>Platinum - $520</h3>
            <h4>Golf Outing Foursome + 4 Mulligans</h4>
            <h4>+ 4 entries in the “split the pot” putting contest</h4>
            <h4>+ Team entry for all game/contest holes</h4>
            <p className='lead'>
              make sure to list all 4 golfers on the donate screen
            </p>
            <form
              action='https://www.paypal.com/donate'
              method='post'
              target='_top'
            >
              <input
                type='hidden'
                name='hosted_button_id'
                value='35FM3N8SCKMPY'
              />
              <input
                type='image'
                src='https://www.paypalobjects.com/en_US/i/btn/btn_donateCC_LG.gif'
                border='0'
                name='submit'
                title='PayPal - The safer, easier way to pay online!'
                alt='Donate with PayPal button'
              />
              <img
                alt=''
                border='0'
                src='https://www.paypal.com/en_US/i/scr/pixel.gif'
                width='1'
                height='1'
              />
            </form>
          </div> */}

          <div className="GolfSection2-3">
            <h3>Individual Dinner - $20</h3>
            <form
              action="https://www.paypal.com/cgi-bin/webscr"
              method="post"
              target="_blank"
              className="formIndividual"
            >
              <input type="hidden" name="cmd" value="_s-xclick" />
              <input
                type="hidden"
                name="hosted_button_id"
                value="H37SKV5K33FZL"
              />
              <table>
                <tr>
                  <td>
                    <input
                      type="hidden"
                      name="on0"
                      value="Reservation Without the Golf"
                    />
                    Reservation Without the Golf
                  </td>
                </tr>
                <tr>
                  <td>
                    <input type="text" name="os0" maxLength="200" />
                  </td>
                </tr>
              </table>
              <input type="hidden" name="currency_code" value="USD" />
              <input
                type="image"
                src="https://www.paypalobjects.com/en_US/i/btn/btn_cart_LG.gif"
                border="0"
                name="submit"
                title="PayPal - The safer, easier way to pay online!"
                alt="Add to Cart"
              />
            </form>
          </div>
          <div className="GolfSection2-4">
            <h3>1 Hole Sponsorship - $100</h3>
            <p className="lead">a fun way to donate!</p>
            <form
              align="center"
              action="https://www.paypal.com/cgi-bin/webscr"
              method="post"
              target="_top"
            >
              <input name="cmd" type="hidden" value="_s-xclick" />{' '}
              <input
                name="hosted_button_id"
                type="hidden"
                value="ZVTVFJNSKM7S2"
              />{' '}
              <input
                alt="PayPal - The safer, easier way to pay online!"
                border="0"
                name="submit"
                src="https://www.paypalobjects.com/en_US/i/btn/btn_donateCC_LG.gif"
                type="image"
              />{' '}
              <img
                alt=""
                border="0"
                height="1"
                src="https://www.paypalobjects.com/en_US/i/scr/pixel.gif"
                width="1"
              />
            </form>
          </div>
        </section>

        <FoundationInfoSection />
      </Fragment>
    );
  }
}

export default GolfSections;
