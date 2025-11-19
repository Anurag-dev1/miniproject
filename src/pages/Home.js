import React, { useState } from 'react';

const Home = () => {
  const images = [
    { src: '/images/monastery2.jpg', alt: 'Mountain monastery at sunset' },
    { src: '/images/gallary2.jpg', alt: 'Ancient temple and misty valley' },
    { src: '/images/gallery3.jpg', alt: 'Stairway and prayer flags' },
    { src: '/images/monastery3.jpg', alt: 'Golden monastery dome at dusk' },
    { src: '/images/gallery5.jpg', alt: 'Monastery courtyard' },
    { src: '/images/gallery6.jpg', alt: 'Tranquil monastery lake reflection' }
  ];

  const [activeImage, setActiveImage] = useState(null);

  const openImage = (idx) => {
    setActiveImage(idx);
  };

  return (
    <div className="text-center">
      <h1>Welcome to Monastery360</h1>
      <p className="lead">Experience the tranquility and beauty of monasteries from around the world.</p>
      <div className="mt-5 section fade-up">
        <h2>360° Virtual Tours</h2>
        
        {/*
          You will need to use a library like React 360 or Pannellum to create the virtual tour.
          Replace the div below with your 360 viewer component.
          Here is a 360 image you can use (requires attribution):
          https://commons.wikimedia.org/wiki/File:Hemis_Monastery_360_Degree_View.jpg
        */}
        <div className="position-relative" style={{ height: '420px', width: '100%', borderRadius: '6px', overflow: 'hidden', border: '1px solid var(--secondary-color)' }}>
          <a
            href="https://commons.wikimedia.org/wiki/File:Hemis_Monastery_360_Degree_View.jpg"
            target="_blank"
            rel="noreferrer"
            aria-label="Open Hemis Monastery 360° view in new tab"
            style={{ display: 'block', height: '100%', color: 'inherit', textDecoration: 'none' }}
          >
            <div
              style={{
                height: '100%',
                width: '100%',
                backgroundImage: "url('/images/monastery3.jpg')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                filter: 'brightness(0.6)'
              }}
            />

            <div className="position-absolute top-50 start-50 translate-middle text-center text-white" style={{ pointerEvents: 'none' }}>
              <h3 style={{ margin: 0, fontWeight: 700 }}>Explore a 360° Virtual Tour</h3>
              <p style={{ margin: '8px 0 0', opacity: 0.95 }}>Click to open the full 360° view in a new tab</p>
              <div style={{ marginTop: 12, pointerEvents: 'auto' }}>
                <button className="btn btn-light" style={{ cursor: 'pointer' }}>Open 360° Tour</button>
              </div>
            </div>
          </a>
        </div>
      </div>

      <div className="mt-5">
        <h2>Gallery</h2>
        <div className="row">
          {images.map((img, idx) => (
            <div className="col-sm-6 col-md-4 mb-4" key={idx}>
              <div className="gallery-card" style={{ cursor: 'pointer' }} onClick={() => openImage(idx)}>
                <img src={img.src} className="gallery-img" alt={img.alt} />
              </div>
              <p className="mt-2 mb-0 text-muted" style={{ fontSize: '0.95rem' }}>{img.alt}</p>
            </div>
          ))}
        </div>

        {/* Inline image modal / lightbox */}
        {activeImage !== null && (
          <div className="image-modal" onClick={() => setActiveImage(null)}>
            <div className="image-modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="btn-close btn-close-white modal-close" aria-label="Close" onClick={() => setActiveImage(null)}></button>
              <img src={images[activeImage].src} alt={images[activeImage].alt} style={{ width: '100%', maxHeight: '70vh', objectFit: 'contain', borderRadius: 8 }} />
              <div className="mt-3 d-flex justify-content-between align-items-center">
                <div className="text-muted" style={{ fontSize: '0.95rem' }}>{images[activeImage].alt}</div>
                <a href={images[activeImage].src} target="_blank" rel="noreferrer" className="btn btn-sm btn-primary">Open full image</a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
