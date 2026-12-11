import React from 'react';

export default function ProductCard({ product, onSelect, onAddToCart }) {
  const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);

  return (
    <article className="product-card">
      <div className="product-visual" onClick={() => onSelect(product)}>
        <span className="product-badge">{discount}% OFF</span>
        <span className="product-visual-icon" aria-hidden="true">
          {product.icon}
        </span>
      </div>

      <div className="product-body">
        <span className="product-cat">{product.category}</span>
        <h3 className="product-title" onClick={() => onSelect(product)}>
          {product.name}
        </h3>
        <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
          ★ {product.rating.toFixed(1)} • {product.specs.split('•')[0].trim()}
        </div>

        <div className="product-price-row">
          <span className="price-now">₹{product.price.toLocaleString('en-IN')}</span>
          <span className="price-old">₹{product.oldPrice.toLocaleString('en-IN')}</span>
        </div>

        <div className="product-actions">
          <button className="btn btn-primary" style={{ padding: '0.55rem 0.9rem' }} onClick={() => onAddToCart(product)}>
            Add to Cart
          </button>
          <button className="btn btn-outline" style={{ padding: '0.55rem 0.8rem' }} onClick={() => onSelect(product)}>
            View
          </button>
        </div>
      </div>
    </article>
  );
}
