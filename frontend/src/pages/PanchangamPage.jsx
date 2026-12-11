import React, { useState } from 'react';
import { DEVOTIONAL_THOUGHTS, DAILY_PANCHANGAM, UPCOMING_FESTIVALS } from '../data/catalog';

export default function PanchangamPage() {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const currentQuote = DEVOTIONAL_THOUGHTS[quoteIdx];

  const handleNextQuote = () => {
    setQuoteIdx((prev) => (prev + 1) % DEVOTIONAL_THOUGHTS.length);
  };

  return (
    <main className="section-pad">
      <div className="container">
        <span className="eyebrow">DAILY SPIRITUAL GUIDE</span>
        <h1 style={{ marginBottom: '1.5rem' }}>Panchangam, Devotional Quotes &amp; Festivals</h1>

        <div className="categories-space-panel" style={{ marginBottom: '1.5rem', background: 'linear-gradient(145deg, #fffdf8, #fdf0dc)' }}>
          <span className="eyebrow">DEVOTIONAL THOUGHT OF THE DAY</span>
          <blockquote style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', margin: '0.5rem 0', color: 'var(--maroon-dark)' }}>
            {currentQuote.quote}
          </blockquote>
          <p style={{ color: 'var(--muted)', fontWeight: 600, marginBottom: '1rem' }}>{currentQuote.author}</p>
          <button className="btn btn-saffron" onClick={handleNextQuote}>
            Next Quote →
          </button>
        </div>

        <div className="quick-links-grid">
          <div className="quick-feature-card">
            <span className="eyebrow">TODAY&apos;S PANCHANGAM</span>
            <h3>Auspicious Timings</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.6rem', fontSize: '0.94rem' }}>
              <li><strong>Tithi:</strong> {DAILY_PANCHANGAM.tithi}</li>
              <li><strong>Nakshatra:</strong> {DAILY_PANCHANGAM.nakshatra}</li>
              <li><strong>Abhijit Muhurat:</strong> {DAILY_PANCHANGAM.abhijitMuhurat}</li>
              <li><strong>Rahu Kaal:</strong> {DAILY_PANCHANGAM.rahukaal}</li>
              <li><strong>God of the Day:</strong> {DAILY_PANCHANGAM.godOfTheDay}</li>
              <li><strong>Mantra:</strong> <em>{DAILY_PANCHANGAM.mantra}</em></li>
            </ul>
          </div>

          <div className="quick-feature-card">
            <span className="eyebrow">UPCOMING FESTIVALS</span>
            <h3>Sacred Calendar</h3>
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              {UPCOMING_FESTIVALS.map((f) => (
                <div key={f.name} style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
                  <div style={{ fontWeight: 700, color: 'var(--maroon)' }}>
                    {f.date} — {f.name}
                  </div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--muted)' }}>{f.note}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
