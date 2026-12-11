import React, { useState } from 'react';
import { INITIAL_REVIEWS, PRODUCTS } from '../data/catalog';

export default function ReviewsPage({ onShowToast }) {
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [product, setProduct] = useState(PRODUCTS[0].name);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const newReview = {
      id: Date.now(),
      name,
      city,
      product,
      rating: Number(rating),
      comment
    };
    setReviews([newReview, ...reviews]);
    setName('');
    setCity('');
    setComment('');
    onShowToast('Thank you! Your devotional review has been added.');
  };

  return (
    <main className="section-pad">
      <div className="container">
        <span className="eyebrow">DEVOTEE TRUST</span>
        <h1 style={{ marginBottom: '1.5rem' }}>Customer Reviews &amp; Ratings</h1>

        <div className="quick-links-grid" style={{ alignItems: 'start' }}>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {reviews.map((rev) => (
              <div key={rev.id} className="quick-feature-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong>{rev.name} ({rev.city})</strong>
                  <span style={{ color: 'var(--saffron)', fontWeight: 700 }}>{'★'.repeat(rev.rating)}</span>
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--peacock)', fontWeight: 600 }}>{rev.product}</div>
                <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.94rem' }}>{rev.comment}</p>
              </div>
            ))}
          </div>

          <div className="categories-space-panel">
            <h3 style={{ marginBottom: '1rem', fontSize: '1.4rem' }}>Write a Review</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Your Name</label>
                <input type="text" required placeholder="e.g. Meera Krishnan" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="form-group">
                <label>City</label>
                <input type="text" required placeholder="e.g. Bengaluru" value={city} onChange={(e) => setCity(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Product</label>
                <select value={product} onChange={(e) => setProduct(e.target.value)}>
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Rating</label>
                <select value={rating} onChange={(e) => setRating(e.target.value)}>
                  <option value={5}>5 Stars — Excellent</option>
                  <option value={4}>4 Stars — Very Good</option>
                  <option value={3}>3 Stars — Good</option>
                </select>
              </div>
              <div className="form-group">
                <label>Your Experience</label>
                <textarea rows="3" required placeholder="Share your thoughts..." value={comment} onChange={(e) => setComment(e.target.value)} />
              </div>
              <button type="submit" className="btn btn-primary full-width">
                Submit Review
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
