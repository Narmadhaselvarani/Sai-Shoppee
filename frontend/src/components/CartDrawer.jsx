import React from 'react';

export default function CartDrawer({ open, items, onClose, onUpdateQty, onCheckout }) {
  if (!open) return null;

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping Cart" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h3>Your Sacred Cart</h3>
          <button className="modal-close" style={{ position: 'static' }} aria-label="Close cart" onClick={onClose}>
            &times;
          </button>
        </div>

        <div className="cart-items">
          {items.length === 0 ? (
            <p style={{ color: 'var(--muted)', textAlign: 'center', marginTop: '2rem' }}>
              Your cart is empty. Add devotional treasures to begin.
            </p>
          ) : (
            items.map((item) => (
              <div key={item.id} className="cart-item">
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{item.name}</div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--maroon)', fontWeight: 700 }}>
                    ₹{(item.price * item.qty).toLocaleString('en-IN')}
                  </div>
                </div>
                <div className="qty-controls">
                  <button aria-label="Decrease quantity" onClick={() => onUpdateQty(item.id, -1)}>
                    −
                  </button>
                  <span>{item.qty}</span>
                  <button aria-label="Increase quantity" onClick={() => onUpdateQty(item.id, 1)}>
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="drawer-footer">
          <div className="cart-subtotal">
            <span>Total</span>
            <strong>₹{total.toLocaleString('en-IN')}</strong>
          </div>
          <button className="btn btn-primary full-width" disabled={items.length === 0} onClick={onCheckout}>
            Proceed to Checkout
          </button>
        </div>
      </aside>
    </div>
  );
}
