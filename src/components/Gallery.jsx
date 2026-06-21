import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

const GALLERY_IMAGES = [
  {
    id: 0,
    src: '/assets/bulle_main.jpg',
    alt: 'La Bulle Gourmandise Café Vibe',
    title: 'Notre Salon Djerbien',
    desc: 'Un magnifique lieu à Djerba pour savourer le meilleur du sucré et du salé.'
  },
  {
    id: 1,
    src: '/assets/bulle_1.jpg',
    alt: 'Pâtisserie fine et café',
    title: 'Douceurs Créations',
    desc: 'Des pièces artisanales préparées avec soin chaque matin.'
  },
  {
    id: 2,
    src: '/assets/bulle_2.jpg',
    alt: 'Sélection sucrée gourmande',
    title: 'Le Goûter Idéal',
    desc: 'Assortiment de pâtisseries gourmandes pour vos pauses douceur.'
  },
  {
    id: 3,
    src: '/assets/bulle_3.jpg',
    alt: 'Atelier gourmand desserts',
    title: 'L\'Art du Détail',
    desc: 'Chaque détail compte pour sublimer le goût et le visuel.'
  },
  {
    id: 4,
    src: '/assets/bulle_4.jpg',
    alt: 'Boissons et matcha specialties',
    title: 'Matcha & Cafés',
    desc: 'Délicieux breuvages glacés, thés et cafés de spécialité.'
  },
  {
    id: 5,
    src: '/assets/bulle_5.jpg',
    alt: 'Comptoir de la Bulle Gourmandise',
    title: 'Notre Vitrine',
    desc: 'Le rendez-vous incontournable des gourmets à Djerba.'
  }
];

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = (index) => {
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden'; // Lock background scroll
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    document.body.style.overflow = ''; // Unlock scroll
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === GALLERY_IMAGES.length - 1 ? 0 : prev + 1));
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1));
  };

  return (
    <section id="galerie" className="gallery-section section-padding">
      <div className="container">
        
        <div className="section-title-wrap">
          <span className="section-subtitle">Instants Gourmands</span>
          <h2 className="section-title">Galerie Visuelle</h2>
        </div>

        {/* Gallery Grid */}
        <div className="gallery-grid">
          {GALLERY_IMAGES.map((img, index) => (
            <div 
              key={img.id} 
              className="gallery-item"
              onClick={() => openLightbox(index)}
            >
              <img src={img.src} alt={img.alt} className="gallery-img" />
              
              {/* Premium Hover Card */}
              <div className="gallery-hover-overlay">
                <Maximize2 size={24} className="overlay-icon" />
                <div className="overlay-text">
                  <h3 className="overlay-title">{img.title}</h3>
                  <p className="overlay-desc">{img.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {lightboxIndex !== null && (
          <div className="lightbox-overlay" onClick={closeLightbox}>
            <button className="lightbox-close-btn" onClick={closeLightbox} aria-label="Fermer">
              <X size={24} />
            </button>
            
            <button className="lightbox-arrow-btn arrow-left" onClick={prevImage} aria-label="Précédent">
              <ChevronLeft size={36} />
            </button>

            <div className="lightbox-content-wrapper" onClick={(e) => e.stopPropagation()}>
              <div className="lightbox-image-box">
                <img 
                  src={GALLERY_IMAGES[lightboxIndex].src} 
                  alt={GALLERY_IMAGES[lightboxIndex].alt} 
                  className="lightbox-active-img"
                />
              </div>
              <div className="lightbox-info-panel">
                <h3 className="lightbox-title">{GALLERY_IMAGES[lightboxIndex].title}</h3>
                <p className="lightbox-desc">{GALLERY_IMAGES[lightboxIndex].desc}</p>
                <span className="lightbox-counter">
                  {lightboxIndex + 1} / {GALLERY_IMAGES.length}
                </span>
              </div>
            </div>

            <button className="lightbox-arrow-btn arrow-right" onClick={nextImage} aria-label="Suivant">
              <ChevronRight size={36} />
            </button>
          </div>
        )}

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .gallery-section {
          background-color: var(--bg-card);
          border-top: 1px solid var(--border-light);
          border-bottom: 1px solid var(--border-light);
          position: relative;
        }
        
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        
        @media (max-width: 900px) {
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
          }
        }
        
        @media (max-width: 480px) {
          .gallery-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
        }
        
        .gallery-item {
          position: relative;
          border-radius: var(--radius-md);
          overflow: hidden;
          aspect-ratio: 4 / 3;
          box-shadow: var(--shadow-sm);
          cursor: pointer;
          background-color: var(--bg-app);
          border: 1px solid var(--border-light);
          transition: transform var(--transition-spring), box-shadow var(--transition-normal);
        }
        
        .gallery-item:hover {
          transform: translateY(-4px) scale(1.01);
          box-shadow: var(--shadow-gold), var(--shadow-md);
        }
        
        .gallery-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform var(--transition-slow);
        }
        
        .gallery-item:hover .gallery-img {
          transform: scale(1.06);
        }
        
        /* Hover Overlay */
        .gallery-hover-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to top, rgba(44, 26, 12, 0.9) 0%, rgba(44, 26, 12, 0.4) 60%, transparent 100%);
          opacity: 0;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 24px;
          transition: opacity var(--transition-normal);
          z-index: 2;
        }
        
        .gallery-item:hover .gallery-hover-overlay {
          opacity: 1;
        }
        
        .overlay-icon {
          color: var(--color-accent-light);
          align-self: flex-end;
          transform: scale(0.8);
          transition: transform var(--transition-spring);
        }
        
        .gallery-item:hover .overlay-icon {
          transform: scale(1);
        }
        
        .overlay-text {
          transform: translateY(10px);
          transition: transform var(--transition-normal);
        }
        
        .gallery-item:hover .overlay-text {
          transform: translateY(0);
        }
        
        .overlay-title {
          font-family: var(--font-serif);
          color: #FFFFFF;
          font-size: 20px;
          margin-bottom: 4px;
        }
        
        .overlay-desc {
          color: #E6DFD9;
          font-size: 13px;
          line-height: 1.4;
        }
        
        /* Lightbox modal styling */
        .lightbox-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background-color: rgba(18, 10, 5, 0.95);
          backdrop-filter: blur(8px);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: fadeIn 0.3s ease-out;
        }
        
        .lightbox-close-btn {
          position: absolute;
          top: 24px;
          right: 24px;
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.08);
          color: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: all var(--transition-fast);
        }
        
        .lightbox-close-btn:hover {
          background-color: var(--color-accent);
          transform: scale(1.05);
        }
        
        .lightbox-arrow-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.05);
          color: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition-fast);
          z-index: 10;
        }
        
        .lightbox-arrow-btn:hover {
          background-color: var(--color-accent);
          color: #FFFFFF;
        }
        
        .arrow-left {
          left: 40px;
        }
        
        .arrow-right {
          right: 40px;
        }
        
        @media (max-width: 768px) {
          .lightbox-arrow-btn {
            display: none; /* Hide side arrows on mobile, simplify interaction */
          }
        }
        
        .lightbox-content-wrapper {
          background-color: var(--bg-card);
          border-radius: var(--radius-lg);
          overflow: hidden;
          width: 90%;
          max-width: 800px;
          box-shadow: 0 30px 70px rgba(0,0,0,0.5);
          border: 1px solid var(--border-light);
          display: flex;
          flex-direction: column;
          animation: float 0.3s ease-out;
        }
        
        .lightbox-image-box {
          width: 100%;
          max-height: 70vh;
          overflow: hidden;
          background-color: #000;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        
        .lightbox-active-img {
          max-width: 100%;
          max-height: 70vh;
          object-fit: contain;
        }
        
        .lightbox-info-panel {
          padding: 24px;
          position: relative;
          background-color: var(--bg-card);
        }
        
        .lightbox-title {
          font-family: var(--font-serif);
          font-size: 22px;
          color: var(--text-main);
          margin-bottom: 6px;
        }
        
        .lightbox-desc {
          color: var(--text-muted);
          font-size: 14px;
          line-height: 1.5;
        }
        
        .lightbox-counter {
          position: absolute;
          right: 24px;
          top: 24px;
          font-size: 13px;
          color: var(--text-light);
          font-weight: 500;
        }
      `}} />
    </section>
  );
}
