import React from 'react';
import PaypalForm from './PaypalForm';

/**
 * A ticket, sponsorship or donation option: title, price, optional details,
 * and its PayPal form. Set soldOut to show a "Sold out" banner and disable
 * the form.
 */
const TicketCard = ({
  title,
  price,
  priceSuffix,
  badge,
  soldOut = false,
  children,
  ...formProps
}) => (
  <article className={`TicketCard${soldOut ? ' is-sold-out' : ''}`}>
    {badge && <p className="TicketCard-badge">{badge}</p>}
    <h3 className="TicketCard-title">{title}</h3>
    <p className="TicketCard-price">
      {price}
      {priceSuffix && (
        <span className="TicketCard-price-suffix">{priceSuffix}</span>
      )}
    </p>
    {children && <div className="TicketCard-details">{children}</div>}
    {soldOut && <p className="TicketCard-soldout">Sold out</p>}
    <PaypalForm {...formProps} disabled={soldOut} />
  </article>
);

export default TicketCard;
