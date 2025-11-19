import React, { useEffect, useRef, useState } from 'react';
import { monasteries } from '../data/monasteries';

const MapPage = () => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    const loadLeaflet = async () => {
      if (!window.L) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        document.head.appendChild(link);

        await new Promise((resolve) => {
          const script = document.createElement('script');
          script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
          script.onload = resolve;
          document.body.appendChild(script);
        });
      }

      const L = window.L;
      if (!mapRef.current) return;

      mapInstanceRef.current = L.map(mapRef.current).setView([33.5, 77.5], 6);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(mapInstanceRef.current);

      monasteries.forEach(m => {
        if (m.lat && m.lng) {
          const marker = L.marker([m.lat, m.lng]).addTo(mapInstanceRef.current);
          const popup = `
            <div style="max-width:220px">
              <strong>${m.name}</strong>
              <div style="margin-top:8px"><img src="${m.image}" style="width:100%;height:90px;object-fit:cover;border-radius:6px" /></div>
              <div style="margin-top:8px"><a href=\"/plan-your-visit\">View details</a></div>
            </div>`;
          marker.bindPopup(popup);
          markersRef.current[m.id] = marker;
        }
      });

      if (mounted) setReady(true);
    };

    loadLeaflet();

    return () => {
      mounted = false;
      if (mapInstanceRef.current && mapInstanceRef.current.remove) mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
      markersRef.current = {};
    };
  }, []);

  const focusMonastery = (m) => {
    const map = mapInstanceRef.current;
    const marker = markersRef.current[m.id];
    if (map && marker) {
      map.setView([m.lat, m.lng], 12, { animate: true });
      marker.openPopup();
    }
  };

  return (
    <div className="section">
      <div className="mb-4">
        <h1 className="fade-up">Monasteries Map</h1>
        <p className="lead fade-up">Explore monastery locations on the interactive map. Click markers for quick details.</p>
      </div>

      <div className="row">
        <div className="col-md-4 mb-3">
          <div className="decorative-border" style={{ maxHeight: 560, overflow: 'auto' }}>
            <h5 style={{ marginTop: 0 }}>Monasteries</h5>
            <ul className="list-unstyled">
              {monasteries.map(m => (
                <li key={m.id} style={{ padding: '10px 0', borderBottom: '1px dashed rgba(0,0,0,0.06)' }}>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <img src={m.image} alt={m.name} style={{ width: 72, height: 56, objectFit: 'cover', borderRadius: 6 }} />
                    <div style={{ flex: 1 }}>
                      <strong style={{ display: 'block' }}>{m.name}</strong>
                      <div className="text-muted" style={{ fontSize: '0.9rem' }}>{m.description.slice(0, 70)}...</div>
                    </div>
                    <div>
                      <button className="btn btn-sm btn-primary" onClick={() => focusMonastery(m)}>See on map</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="col-md-8">
          <div className="map-container decorative-border" ref={mapRef} />
        </div>
      </div>
    </div>
  );
};

export default MapPage;
