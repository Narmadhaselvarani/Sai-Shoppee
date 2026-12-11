import React from 'react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'categories', label: 'Categories' },
  { id: 'price', label: 'Price' },
  { id: 'panchangam', label: 'Panchangam' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contact' }
];

export default function Header({
  activePage,
  onNavigate,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  cartCount,
  onOpenCart
}) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <button className="brand" aria-label="Sai Shoppee Home" onClick={() => onNavigate('home')}>
          <div className="temple-logo" title="Sai Shoppee Temple Emblem">
            <svg viewBox="0 0 44 44" width="32" height="32" fill="none" aria-hidden="true">
              <path d="M22 4 L22 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="22" cy="7" r="2" fill="#D96B14" />
              <path d="M16 14 L22 8 L28 14 Z" fill="#C89B3C" stroke="currentColor" strokeWidth="1.3" />
              <rect x="13" y="14" width="18" height="5" rx="1" fill="#F4C76B" stroke="currentColor" strokeWidth="1.2" />
              <rect x="10" y="19" width="24" height="6" rx="1" fill="#E8AE38" stroke="currentColor" strokeWidth="1.2" />
              <path d="M8 25 H36 V37 H8 Z" fill="#FFF8EE" stroke="currentColor" strokeWidth="1.4" />
              <path d="M18 37 V29 Q22 26 26 29 V37" fill="currentColor" />
            </svg>
          </div>
          <div>
            <span className="brand-name">Sai Shoppee</span>
            <span className="brand-sub">Devotional &amp; Sacred Store</span>
          </div>
        </button>

        <form className="search-bar" role="search" onSubmit={onSearchSubmit}>
          <input
            type="search"
            placeholder="Search statues, diyas, books..."
            aria-label="Search products"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        <nav className="main-nav" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={`nav-link ${activePage === item.id ? 'active' : ''}`}
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <button className="cart-btn" aria-label="Open Shopping Cart" onClick={onOpenCart}>
            <span>🛒 Cart</span>
            <span className="cart-count">{cartCount}</span>
          </button>
        </div>
      </div>

      <nav className="container mobile-nav" aria-label="Mobile Navigation">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            className={`nav-link ${activePage === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
