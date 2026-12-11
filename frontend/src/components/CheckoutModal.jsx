import React, { useState } from 'react';

export default function CheckoutModal({ open, total, onClose, onConfirmOrder }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState('UPI / Online Payment');

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onConfirmOrder({ name, phone, address, payment });
    setName('');
    setPhone('');
    setAddress('');
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" aria-label="Close checkout" onClick={onClose}>
          &times;
        </button>

        <span className="eyebrow">SACRED ORDER CHECKOUT</span>
        <h2 style={{ fontSize: '1.75rem', color: 'var(--maroon-dark)', marginBottom: '1rem' }}>
          Complete Your Order (₹{total.toLocaleString('en-IN')})
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" required placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="form-group">
            <label>WhatsApp / Phone Number</label>
            <input type="tel" required placeholder="+91 98765 43210" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Delivery Address</label>
            <textarea rows="2" required placeholder="House No, Street, City, PIN" value={address} onChange={(e) => setAddress(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Payment Method</label>
            <select value={payment} onChange={(e) => setPayment(e.target.value)}>
              <option>UPI / Online Payment</option>
              <option>Cash on Delivery (COD)</option>
            </select>
          </div>
          <button type="submit" className="btn btn-saffron full-width">
            Place Sacred Order
          </button>
        </form>
      </div>
    </div>
  );
}
