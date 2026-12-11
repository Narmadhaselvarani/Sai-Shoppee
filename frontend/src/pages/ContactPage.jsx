import React, { useState } from 'react';

export default function ContactPage({ onShowToast }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setName('');
    setPhone('');
    setMessage('');
    onShowToast('Namaste! Your message has been received. We will reply shortly.');
  };

  return (
    <main className="section-pad">
      <div className="container">
        <span className="eyebrow">GET IN TOUCH</span>
        <h1 style={{ marginBottom: '1.5rem' }}>Contact Sai Shoppee</h1>

        <div className="quick-links-grid">
          <div className="quick-feature-card">
            <h3>Sacred Store &amp; Support</h3>
            <p style={{ color: 'var(--muted)' }}>
              Have questions about idol sizes, custom zari vastra, bulk temple orders, or shipping? Reach out anytime.
            </p>
            <p><strong>WhatsApp Support:</strong> +91 90000 00000</p>
            <p><strong>Email:</strong> namaste@saishoppee.in</p>
            <p><strong>Hours:</strong> Mon – Sat, 9:00 AM – 8:00 PM IST</p>
          </div>

          <div className="categories-space-panel">
            <h3 style={{ marginBottom: '1rem' }}>Send a Message</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Your Name</label>
                <input type="text" required placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Phone / WhatsApp</label>
                <input type="tel" required placeholder="+91 98765 43210" value={phone} onChange={(e) => setPhone(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea rows="3" required placeholder="How can we help you?" value={message} onChange={(e) => setMessage(e.target.value)} />
              </div>
              <button type="submit" className="btn btn-saffron full-width">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
