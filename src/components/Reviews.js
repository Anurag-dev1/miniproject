import React, { useEffect, useState } from 'react';

const Reviews = ({ monasteryId }) => {
  const storageKey = `reviews_${monasteryId}`;
  const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState({ name: '', rating: 5, comment: '' });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) setReviews(JSON.parse(raw));
    } catch (e) {
      setReviews([]);
    }
  }, [storageKey]);

  const submit = (e) => {
    e.preventDefault();
    const entry = { ...form, date: new Date().toISOString() };
    const next = [entry, ...reviews];
    setReviews(next);
    localStorage.setItem(storageKey, JSON.stringify(next));
    setForm({ name: '', rating: 5, comment: '' });
    // Notify other components (e.g., Explore) that reviews changed
    try {
      window.dispatchEvent(new CustomEvent('reviewsUpdated', { detail: { monasteryId } }));
    } catch (err) {
      // ignore in environments that don't support CustomEvent
    }
  };

  return (
    <div>
      <div>
        {reviews.length === 0 && <div className="text-muted">No reviews yet — be the first to share your experience.</div>}
        {reviews.map((r, i) => (
          <div key={i} style={{ padding: '10px 0', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong>{r.name || 'Anonymous'}</strong>
              <small className="text-muted">{new Date(r.date).toLocaleDateString()}</small>
            </div>
            <div style={{ margin: '6px 0' }}>
              {Array.from({ length: Number(r.rating) }).map((_, idx) => (
                <i key={idx} className="bi bi-star-fill" style={{ color: '#E5C07B', marginRight: 2 }}></i>
              ))}
            </div>
            <div style={{ color: 'rgba(0,0,0,0.7)' }}>{r.comment}</div>
          </div>
        ))}
      </div>

      <form onSubmit={submit} className="mt-3">
        <div className="mb-2">
          <label className="form-label">Name</label>
          <input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div className="mb-2">
          <label className="form-label">Rating</label>
          <select className="form-select" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })}>
            <option value={5}>5 - Excellent</option>
            <option value={4}>4 - Very good</option>
            <option value={3}>3 - Good</option>
            <option value={2}>2 - Fair</option>
            <option value={1}>1 - Poor</option>
          </select>
        </div>
        <div className="mb-2">
          <label className="form-label">Comment</label>
          <textarea className="form-control" rows={3} value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })}></textarea>
        </div>
        <div className="d-flex justify-content-end">
          <button className="btn btn-primary btn-sm" type="submit">Submit Review</button>
        </div>
      </form>
    </div>
  );
};

export default Reviews;
