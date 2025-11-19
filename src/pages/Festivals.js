import React from 'react';
import { festivals } from '../data/festivals';

const Festivals = () => {
  return (
    <div className="section">
      <div className="mb-4">
        <h1 className="fade-up">Upcoming Festivals</h1>
        <p className="lead fade-up">Stay updated on the vibrant festivals celebrated at our featured monasteries.</p>
      </div>

      <div className="row">
        {festivals.map(festival => (
          <div key={festival.id} className="col-md-6 mb-4">
            <div className="card bg-transparent border-0 fade-up">
              <div className="p-4" style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))', borderRadius: 12, border: '1px solid rgba(255,255,255,0.04)' }}>
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <h5 style={{ marginBottom: 6 }}>{festival.name}</h5>
                    <p className="text-muted mb-2">{festival.description || ''}</p>
                    <p className="mb-0" style={{ fontSize: '0.95rem' }}><strong>Location:</strong> {festival.location}</p>
                  </div>
                  <div className="text-end">
                    <span className="badge" style={{ background: 'var(--secondary-color)', color: 'var(--primary-color)', padding: '8px 12px', borderRadius: 20, fontWeight: 600 }}>{festival.date}</span>
                    <div className="mt-2">
                      <a href="#" className="btn btn-primary btn-sm mt-2"><i className="bi bi-calendar-event me-1"></i> Add to calendar</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Festivals;
