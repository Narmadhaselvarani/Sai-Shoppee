import React from 'react';

export default function ProductModal({ product, onClose, onAddToCart }) {
  if (!product) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" aria-label="Close product details" onClick={onClose}>
          &times;
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', alignItems: 'center' }}>
          <div className="product-visual" style={{ borderRadius: '14px', height: '220px' }}>
            <span style={{ fontSize: '5rem' }}>{product.icon}</span>
          </div>

          <div>
            <span className="eyebrow">{product.category}</span>
            <h2 style={{ fontSize: '1.75rem', color: 'var(--maroon-dark)', marginBottom: '0.5rem' }}>{product.name}</h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--peacock)', fontWeight: 600, margin: '0 0 0.75rem' }}>
              ★ {product.rating.toFixed(1)} • {product.specs}
            </p>
            <p style={{ color: 'var(--muted)', fontSize: '0.94rem', marginBottom: '1rem' }}>{product.description}</p>

            <div className="product-price-row" style={{ marginBottom: '1.25rem' }}>
              <span className="price-now" style={{ fontSize: '1.45rem' }}>
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              <span className="price-old">₹{product.oldPrice.toLocaleString('en-IN')}</span>
            </div>

            <button
              className="btn btn-primary full-width"
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
            >
              Add to Sacred Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
