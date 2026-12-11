import React from 'react';
import { PRODUCTS } from '../data/catalog';

export default function PricePage({ onAddToCart, onSelectProduct }) {
  return (
    <main className="section-pad">
      <div className="container">
        <span className="eyebrow">NEW YEAR BLESSING PRICES</span>
        <h1 style={{ marginBottom: '0.5rem' }}>Complete Sacred Price List</h1>
        <p style={{ color: 'var(--muted)', marginBottom: '1.75rem' }}>
          Flat 15% New Year Blessing discount applied. Click any item to view details or add directly to cart.
        </p>

        <div className="categories-space-panel" style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border)', color: 'var(--maroon)' }}>
                <th style={{ padding: '0.75rem' }}>Product</th>
                <th style={{ padding: '0.75rem' }}>Category</th>
                <th style={{ padding: '0.75rem' }}>MRP</th>
                <th style={{ padding: '0.75rem' }}>Offer Price</th>
                <th style={{ padding: '0.75rem' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {PRODUCTS.map((p) => (
                <tr key={p.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '0.85rem 0.75rem', fontWeight: 600, cursor: 'pointer' }} onClick={() => onSelectProduct(p)}>
                    {p.icon} {p.name}
                  </td>
                  <td style={{ padding: '0.85rem 0.75rem', color: 'var(--muted)', fontSize: '0.88rem' }}>{p.category}</td>
                  <td style={{ padding: '0.85rem 0.75rem', textDecoration: 'line-through', color: 'var(--muted)' }}>
                    ₹{p.oldPrice.toLocaleString('en-IN')}
                  </td>
                  <td style={{ padding: '0.85rem 0.75rem', fontWeight: 800, color: 'var(--maroon)' }}>
                    ₹{p.price.toLocaleString('en-IN')}
                  </td>
                  <td style={{ padding: '0.85rem 0.75rem' }}>
                    <button className="btn btn-primary" style={{ padding: '0.4rem 0.85rem', fontSize: '0.82rem' }} onClick={() => onAddToCart(p)}>
                      Add
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
