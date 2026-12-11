import React from 'react';

export default function Footer({ onNavigate }) {
  const links = ['home', 'categories', 'price', 'panchangam', 'reviews', 'contact'];

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <strong className="footer-brand">Sai Shoppee</strong>
          <p style={{ margin: '0.25rem 0 0', fontSize: '0.9rem', opacity: 0.85 }}>
            Traditional, devotional &amp; colorful sacred essentials.
          </p>
        </div>

        <div className="footer-links">
          {links.map((page) => (
            <button key={page} onClick={() => onNavigate(page)} style={{ textTransform: 'capitalize' }}>
              {page}
            </button>
          ))}
        </div>

        <div className="footer-badges">
          <span>Online Payment</span>
          <span>Cash on Delivery</span>
        </div>
      </div>
    </footer>
  );
}
