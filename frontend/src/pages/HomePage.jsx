import React from 'react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import ProductCard from '../components/ProductCard';

export default function HomePage({ onNavigate, onSelectCategory, onSelectProduct, onAddToCart }) {
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 8);

  return (
    <main>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="eyebrow">OM SAI RAM • NEW YEAR BLESSINGS</span>
            <h1>Sacred Devotional Treasures for Every Prayer &amp; Home</h1>
            <p className="hero-desc">
              Welcome to <strong>Sai Shoppee</strong>. Explore handcrafted God &amp; Goddess statues, zari-embroidered
              statue dresses, pure sandalwood incense &amp; dhoops, brass diyas, sacred books, and auspicious devotional
              gifts.
            </p>
            <div className="hero-cta">
              <button className="btn btn-primary" onClick={() => onNavigate('categories')}>
                Shop All Categories
              </button>
              <button className="btn btn-saffron" onClick={() => onNavigate('price')}>
                View New Year Prices
              </button>
            </div>
            <div className="hero-trust">
              <span>✓ Online Payment &amp; Cash on Delivery</span>
              <span>✓ Direct WhatsApp Support</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-frame">
              <div style={{ fontSize: '4.5rem', marginBottom: '0.5rem' }}>🕉️</div>
              <h2 style={{ color: 'var(--maroon)', fontSize: '1.8rem' }}>Shirdi Sai Baba</h2>
              <p style={{ color: 'var(--muted)', fontSize: '0.9rem', margin: '0.4rem 0 0' }}>
                Shraddha &amp; Saburi • Faith &amp; Patience
              </p>
            </div>
            <div className="hero-caption">Om Sai Ram • Sabka Malik Ek</div>
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ padding: '1.5rem 0 0.5rem' }}>
        <div className="container quick-links-grid">
          <div className="quick-feature-card">
            <span className="eyebrow">DAILY SPIRITUAL GUIDE</span>
            <h3>Panchangam, Quotes &amp; Festivals</h3>
            <p style={{ color: 'var(--muted)', margin: 0 }}>
              Read today&apos;s Devotional Thought (with Next Quote), Daily Panchangam, God of the Day, Mantras &amp;
              Upcoming Festivals.
            </p>
            <button className="btn btn-saffron" style={{ alignSelf: 'flex-start' }} onClick={() => onNavigate('panchangam')}>
              Open Panchangam &amp; Quotes →
            </button>
          </div>

          <div className="quick-feature-card">
            <span className="eyebrow">DEVOTEE TRUST</span>
            <h3>Customer Reviews &amp; Ratings</h3>
            <p style={{ color: 'var(--muted)', margin: 0 }}>
              See verified reviews from devotees across India and share your own rating for Sai Shoppee products.
            </p>
            <button className="btn btn-outline" style={{ alignSelf: 'flex-start' }} onClick={() => onNavigate('reviews')}>
              View &amp; Write Reviews →
            </button>
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ paddingTop: '1rem' }}>
        <div className="container">
          <div className="categories-space-panel">
            <div className="catalog-top" style={{ marginBottom: '1.25rem' }}>
              <div>
                <span className="eyebrow">SEPARATE CATEGORIES SPACE</span>
                <h2>Browse Sacred Categories</h2>
              </div>
              <button className="btn btn-outline" onClick={() => onNavigate('categories')}>
                Open Full Categories Page →
              </button>
            </div>

            <div className="cat-cards-grid">
              {CATEGORIES.map((cat) => (
                <div
                  key={cat.name}
                  className="cat-card"
                  onClick={() => {
                    onSelectCategory(cat.name);
                    onNavigate('categories');
                  }}
                >
                  <div className="cat-card-icon">{cat.icon}</div>
                  <div className="cat-card-title">{cat.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ paddingTop: '1rem' }}>
        <div className="container">
          <div className="catalog-top">
            <div>
              <span className="eyebrow">DEVOTEE FAVORITES</span>
              <h2>Top-Rated Products</h2>
            </div>
            <button className="btn btn-outline" onClick={() => onNavigate('categories')}>
              View All {PRODUCTS.length} Products →
            </button>
          </div>

          <div className="product-grid">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
