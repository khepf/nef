import React from 'react';

const PAYPAL_CART_URL = 'https://www.paypal.com/cgi-bin/webscr';

/**
 * A PayPal hosted-button form with a styled submit button.
 *
 * It posts exactly the fields PayPal's own button code posts:
 * cmd=_s-xclick, hosted_button_id, one on/os pair per option, and
 * currency_code when `currency` is set. Only the visual button changes.
 *
 * options: [{ label, paypalName?, type: 'text' | 'select', choices?: [{ value, text }] }]
 *   Each option becomes on0/os0, on1/os1, ... in order. `label` is the
 *   visible label; `paypalName` (default: label) is the on# value PayPal
 *   shows on the order. It must match the option name on the PayPal button.
 */
const PaypalForm = ({
  buttonId,
  options = [],
  currency = 'USD',
  target = '_blank',
  buttonLabel = 'Add to cart',
  variant = 'primary',
  disabled = false,
}) => (
  <form
    className="PaypalForm"
    action={PAYPAL_CART_URL}
    method="post"
    target={target}
  >
    <input type="hidden" name="cmd" value="_s-xclick" />
    <input type="hidden" name="hosted_button_id" value={buttonId} />
    {options.map((option, i) => {
      const id = `${buttonId}-os${i}`;
      return (
        <div className="PaypalForm-field" key={id}>
          <input
            type="hidden"
            name={`on${i}`}
            value={option.paypalName || option.label}
          />
          <label htmlFor={id}>{option.label}</label>
          {option.type === 'select' ? (
            <select id={id} name={`os${i}`} disabled={disabled}>
              {option.choices.map((choice) => (
                <option key={choice.value} value={choice.value}>
                  {choice.text}
                </option>
              ))}
            </select>
          ) : (
            <input
              id={id}
              type="text"
              name={`os${i}`}
              maxLength="200"
              disabled={disabled}
            />
          )}
        </div>
      );
    })}
    {currency && <input type="hidden" name="currency_code" value={currency} />}
    <button
      type="submit"
      className={`btn btn-${variant} PaypalForm-submit`}
      disabled={disabled}
    >
      {buttonLabel}
    </button>
    <p className="PaypalForm-note">Secure checkout with PayPal</p>
  </form>
);

export default PaypalForm;
