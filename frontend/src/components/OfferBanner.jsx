import React from 'react';

export default function OfferBanner({ visible, onClose }) {
  if (!visible) return null;

  return (
    <div className="offer-banner" role="region" aria-label="New Year Offer">
      <div className="offer-inner">
        <span className="offer-badge">NEW YEAR OFFER</span>
        <p>
          Happy New Year Blessing Offer: Flat 15% OFF on Sacred Statues, Diyas &amp; Puja Hampers — Use Code{' '}
          <strong>NEWYEAR15</strong>
        </p>
        <button className="offer-close" aria-label="Dismiss offer" onClick={onClose}>
          &times;
        </button>
      </div>
    </div>
  );
}
