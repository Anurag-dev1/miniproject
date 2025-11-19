import React, { useState, useEffect } from 'react';
import { monasteries } from '../data/monasteries';
import Reviews from '../components/Reviews';

const Explore = () => {
  const [visible, setVisible] = useState({});
  const toggleReviews = (id) => setVisible(prev => ({ ...prev, [id]: !prev[id] }));
  const [averages, setAverages] = useState({});

  const computeAverages = () => {
    const map = {};
    monasteries.forEach(m => {
      try {
        const raw = localStorage.getItem(`reviews_${m.id}`);
        if (!raw) { map[m.id] = 0; return; }
        const arr = JSON.parse(raw);
        if (!Array.isArray(arr) || arr.length === 0) { map[m.id] = 0; return; }
        const sum = arr.reduce((s,it) => s + (Number(it.rating) || 0), 0);
        map[m.id] = +(sum / arr.length).toFixed(2);
      } catch (e) { map[m.id] = 0; }
    });
    setAverages(map);
  };

  useEffect(() => {
    computeAverages();
    const handler = () => computeAverages();
    window.addEventListener('reviewsUpdated', handler);
    return () => window.removeEventListener('reviewsUpdated', handler);
  }, []);

  return (
    <div className="section">
      <div className="mb-4">
        <h1 className="fade-up">Explore Monasteries</h1>
        <p className="lead fade-up">Discover a curated collection of monasteries. Each with its own unique history and beauty.</p>
      </div>

      <div className="row">
        {monasteries.map(monastery => (
          <div key={monastery.id} className="col-md-4 mb-4">
            <div className="card bg-transparent border-0 fade-up">
              <div className="gallery-card">
                <img src={monastery.image} className="gallery-img" alt={monastery.name} />
              </div>
              <div className="mt-3 text-start">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <h5 style={{ marginBottom: 6, marginRight: 6 }}>{monastery.name}</h5>
                  {averages[monastery.id] > 0 ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div>
                        {Array.from({ length: Math.round(averages[monastery.id]) }).map((_, i) => (
                          <i key={i} className="bi bi-star-fill" style={{ color: 'var(--secondary-color)' }}></i>
                        ))}
                        {Array.from({ length: 5 - Math.round(averages[monastery.id]) }).map((_, i) => (
                          <i key={i} className="bi bi-star" style={{ color: 'rgba(0,0,0,0.12)' }}></i>
                        ))}
                      </div>
                      <small className="text-muted">{averages[monastery.id]}</small>
                    </div>
                  ) : (
                    <small className="text-muted">No reviews</small>
                  )}
                </div>
                <p className="text-muted" style={{ fontSize: '0.95rem' }}>{monastery.description}</p>
                <div className="mt-2">
                  <a href="#" className="btn btn-primary btn-sm me-2"><i className="bi bi-eye-fill me-1"></i> View Tour</a>
                  <a href="#" className="btn btn-outline-temple btn-sm"><i className="bi bi-info-circle me-1"></i> Details</a>
                  <button className="btn btn-sm btn-outline-temple ms-2" onClick={() => toggleReviews(monastery.id)} aria-expanded={!!visible[monastery.id]}>
                    <i className="bi bi-chat-left-text me-1"></i> Reviews
                  </button>
                </div>
                {visible[monastery.id] && (
                  <div className="mt-3">
                    <Reviews monasteryId={monastery.id} />
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Explore;
