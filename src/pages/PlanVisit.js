import React, { useState, useEffect } from 'react';
import Reviews from '../components/Reviews';

const PlanVisit = () => {
  const [formSent, setFormSent] = useState(false);

  // Ensure Bootstrap JS is loaded for accordion functionality
  useEffect(() => {
    import('bootstrap/dist/js/bootstrap.bundle.min.js');
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSent(true);
    setTimeout(() => setFormSent(false), 3000);
  };

  return (
    <div className="section">
      <div className="mb-4">
        <h1 className="fade-up">Plan Your Visit</h1>
        <p className="lead fade-up">Find all the information you need to plan your visit to our monasteries. Book guided tours, check opening hours, and get travel tips.</p>
      </div>

      <div className="row">
        <div className="col-md-6 mb-4 fade-up">
          <div style={{ padding: 20, borderRadius: 12, border: '1px solid rgba(255,255,255,0.04)', background: 'linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))' }}>
            <h5>Guided Tours & Tickets</h5>
            <p className="text-muted">Book a guided tour to get the most out of your visit. Small groups, expert guides, and private experiences available.</p>
            <ul className="list-unstyled">
              <li><strong>Duration:</strong> 1–3 hours</li>
              <li><strong>Languages:</strong> English, Spanish, Mandarin (select tours)</li>
              <li><strong>Price:</strong> From $25 per person</li>
            </ul>
            <a href="#" className="btn btn-primary"><i className="bi bi-bookmark-check me-1"></i> Book a tour</a>
          </div>
        </div>

        <div className="col-md-6 mb-4 fade-up">
          <div style={{ padding: 20, borderRadius: 12, border: '1px solid rgba(255,255,255,0.04)', background: 'linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))' }}>
            <h5>Quick Planner</h5>
            {formSent && <div className="alert alert-success">Request sent — we'll contact you soon.</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-2">
                <label className="form-label">Name</label>
                <input className="form-control" required />
              </div>
              <div className="mb-2">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" required />
              </div>
              <div className="mb-2">
                <label className="form-label">Preferred date</label>
                <input type="date" className="form-control" />
              </div>
              <div className="d-flex justify-content-end">
                <button className="btn btn-primary" type="submit">Request Info</button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <div className="mt-4 fade-up">
        <h3>Monastery Information</h3>
        <div className="accordion" id="accordionExample">
          {/* Thiksey Monastery */}
          <div className="accordion-item temple border-0">
            <h2 className="accordion-header" id="headingThiksey">
              <button className="accordion-button collapsed temple" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThiksey" aria-expanded="false" aria-controls="collapseThiksey">
                Thiksey Monastery — Details
              </button>
            </h2>
            <div id="collapseThiksey" className="accordion-collapse collapse" aria-labelledby="headingThiksey" data-bs-parent="#accordionExample">
              <div className="accordion-body temple" style={{ background: 'transparent' }}>
                <div className="row align-items-center">
                  <div className="col-md-4 mb-2 mb-md-0">
                    <img src="/images/gallary2.jpg" alt="Thiksey Monastery" className="img-fluid rounded shadow-sm" />
                  </div>
                  <div className="col-md-8">
                    <strong>Description:</strong> A Tibetan Buddhist monastery of the Yellow Hat sect, noted for its resemblance to the Potala Palace in Lhasa, Tibet.
                    <br />
                    <strong>Opening Hours:</strong> 7:00 AM - 7:00 PM
                    <br />
                    <strong>Address:</strong> Thiksey, Leh, Ladakh 194201, India
                    <br />
                    <strong>Contact:</strong> +91 1982 267 221
                    <div className="mt-3">
                      <h6>Visitor Reviews</h6>
                      <Reviews monasteryId={1} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Hemis Monastery */}
          <div className="accordion-item temple border-0">
            <h2 className="accordion-header" id="headingHemis">
              <button className="accordion-button collapsed temple" type="button" data-bs-toggle="collapse" data-bs-target="#collapseHemis" aria-expanded="false" aria-controls="#collapseHemis">
                Hemis Monastery — Details
              </button>
            </h2>
            <div id="collapseHemis" className="accordion-collapse collapse" aria-labelledby="headingHemis" data-bs-parent="#accordionExample">
              <div className="accordion-body temple" style={{ background: 'transparent' }}>
                <div className="row align-items-center">
                  <div className="col-md-4 mb-2 mb-md-0">
                    <img src="/images/monastery2.jpg" alt="Hemis Monastery" className="img-fluid rounded shadow-sm" />
                  </div>
                  <div className="col-md-8">
                    <strong>Description:</strong> A Himalayan Buddhist monastery of the Drukpa Lineage, in Hemis, Ladakh, India.
                    <br />
                    <strong>Opening Hours:</strong> 8:00 AM - 6:00 PM
                    <br />
                    <strong>Address:</strong> Hemis, Leh, Ladakh 194201, India
                    <br />
                    <strong>Contact:</strong> +91 1982 227 238
                    <div className="mt-3">
                      <h6>Visitor Reviews</h6>
                      <Reviews monasteryId={2} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Key Monastery */}
          <div className="accordion-item temple border-0">
            <h2 className="accordion-header" id="headingKey">
              <button className="accordion-button collapsed temple" type="button" data-bs-toggle="collapse" data-bs-target="#collapseKey" aria-expanded="false" aria-controls="#collapseKey">
                Key Monastery — Details
              </button>
            </h2>
            <div id="collapseKey" className="accordion-collapse collapse" aria-labelledby="headingKey" data-bs-parent="#accordionExample">
              <div className="accordion-body temple" style={{ background: 'transparent' }}>
                <div className="row align-items-center">
                  <div className="col-md-4 mb-2 mb-md-0">
                    <img src="/images/monastery3.jpg" alt="Key Monastery" className="img-fluid rounded shadow-sm" />
                  </div>
                  <div className="col-md-8">
                    <strong>Description:</strong> A Tibetan Buddhist monastery located on top of a hill at an altitude of 4,166 metres above sea level, close to the Spiti River.
                    <br />
                    <strong>Opening Hours:</strong> 6:00 AM - 5:00 PM
                    <br />
                    <strong>Address:</strong> Key, Spiti Valley, Himachal Pradesh 172114, India
                    <br />
                    <strong>Contact:</strong> +91 1906 222 234
                    <div className="mt-3">
                      <h6>Visitor Reviews</h6>
                      <Reviews monasteryId={3} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlanVisit;
