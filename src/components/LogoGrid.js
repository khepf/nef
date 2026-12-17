import React from 'react';

/**
 * A grid of partner or sponsor logos in equal-size boxes.
 *
 * logos: [{ src, name }]
 * showNames: print each name under its logo. When names are shown, the
 * image alt is left empty so screen readers don't read each name twice.
 */
const LogoGrid = ({ logos, showNames = false, label }) => (
  <ul
    className={`LogoGrid${showNames ? ' LogoGrid--captioned' : ''}`}
    aria-label={label}
  >
    {logos.map(({ src, name }) => (
      <li className="LogoGrid-item" key={name}>
        <div className="LogoGrid-logo">
          <img src={src} alt={showNames ? '' : name} loading="lazy" />
        </div>
        {showNames && <p className="LogoGrid-name">{name}</p>}
      </li>
    ))}
  </ul>
);

export default LogoGrid;
