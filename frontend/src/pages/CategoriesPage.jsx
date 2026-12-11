import React from 'react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import ProductCard from '../components/ProductCard';

export default function CategoriesPage({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSelectProduct,
  onAddToCart
}) {
  const filtered = PRODUCTS.filter((p) => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <main className="section-pad">
      <div className="container">
        <div className="catalog-top">
          <div>
            <span className="eyebrow">SACRED COLLECTION</span>
            <h1>All Devotional Categories</h1>
          </div>
          <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
            Showing {filtered.length} of {PRODUCTS.length} products
          </span>
        </div>

        <div className="cat-cards-grid" style={{ marginBottom: '2rem' }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              className={`cat-card ${selectedCategory === cat.name ? 'active' : ''}`}
              onClick={() => onSelectCategory(cat.name)}
              style={{ fontFamily: 'inherit' }}
            >
              <div className="cat-card-icon">{cat.icon}</div>
              <div className="cat-card-title">{cat.name}</div>
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="quick-feature-card" style={{ textAlign: 'center', padding: '2.5rem' }}>
            <h3>No matching devotional products found</h3>
            <p style={{ color: 'var(--muted)' }}>Try clearing your search or selecting &quot;All&quot; categories.</p>
          </div>
        ) : (
          <div className="product-grid">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
