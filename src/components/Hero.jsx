import React from 'react';
import { ArrowRight, MapPin, Coffee } from 'lucide-react';

export default function Hero() {
  return (
    <section id="accueil" className="hero-section">
      <div className="container hero-container animate-fade-in">
        
        {/* Left Column: Text Content */}
        <div className="hero-content">
          <div className="hero-location-badge">
            <MapPin size={14} className="badge-icon" />
            <span>Djerba, Tunisie</span>
          </div>
          
          <h1 className="hero-headline">
            Savourer le meilleur du <span className="text-gold">sucré</span> et du <span className="text-gold">salé</span>.
          </h1>
          
          <p className="hero-description">
            Bienvenue à <strong>La Bulle Gourmandise</strong>, un lieu d'exception conçu pour les passionnés de haute pâtisserie et de saveurs gourmandes. Entrez dans notre bulle de douceur et découvrez nos créations signatures faites maison.
          </p>
          
          <div className="hero-actions">
            <a href="#menu" className="btn-gold">
              <span>Découvrir le Menu</span>
              <ArrowRight size={16} />
            </a>
            <a href="#visiter" className="btn-outline">
              <Coffee size={16} />
              <span>Nous Visiter</span>
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">100%</span>
              <span className="stat-label">Fait Maison</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">Djerba</span>
              <span className="stat-label">Cadre Unique</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">Gourmet</span>
              <span className="stat-label">Ingrédients Nobles</span>
            </div>
          </div>
        </div>

        {/* Right Column: Premium Interactive Collage */}
        <div className="hero-visual">
          <div className="collage-container">
            {/* Background gold mesh/orb blur */}
            <div className="glow-orb"></div>
            
            {/* Main Featured Image */}
            <div className="image-wrapper main-image-wrap">
              <img 
                src="/assets/bulle_main.jpg" 
                alt="La Bulle Gourmandise Vibe" 
                className="hero-img-main"
              />
              <div className="image-overlay-gold"></div>
            </div>
            
            {/* Floating Image 1 (Pastry close-up) */}
            <div className="image-wrapper float-image-1">
              <img 
                src="/assets/bulle_2.jpg" 
                alt="Délicieux Pâtisserie" 
                className="hero-img-float"
              />
            </div>

            {/* Floating Image 2 (Matcha/Drinks close-up) */}
            <div className="image-wrapper float-image-2">
              <img 
                src="/assets/bulle_3.jpg" 
                alt="Boissons de spécialité" 
                className="hero-img-float"
              />
            </div>
            
            {/* Floating Decorative card */}
            <div className="floating-badge-card">
              <span className="badge-title">La Bulle Vibe</span>
              <span className="badge-subtitle">Pâtisserie & Café</span>
            </div>
          </div>
        </div>

      </div>

      {/* CSS specific to Hero */}
      <style dangerouslySetInnerHTML={{__html: `
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding-top: 120px;
          padding-bottom: 60px;
          background: radial-gradient(circle at 10% 20%, rgba(var(--color-gold-rgb), 0.03) 0%, transparent 50%),
                      radial-gradient(circle at 90% 80%, rgba(var(--color-gold-rgb), 0.02) 0%, transparent 50%);
          position: relative;
          overflow: hidden;
        }
        
        .hero-container {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 60px;
          align-items: center;
        }
        
        @media (max-width: 1024px) {
          .hero-container {
            grid-template-columns: 1fr;
            gap: 50px;
            text-align: center;
          }
        }
        
        .hero-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
        
        @media (max-width: 1024px) {
          .hero-content {
            align-items: center;
          }
        }
        
        .hero-location-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background-color: var(--bg-card);
          border: 1px solid var(--border-light);
          padding: 8px 16px;
          border-radius: var(--radius-full);
          font-size: 13px;
          font-weight: 600;
          color: var(--color-accent);
          box-shadow: var(--shadow-sm);
          margin-bottom: 24px;
        }
        
        .hero-headline {
          font-size: 56px;
          font-weight: 700;
          line-height: 1.15;
          letter-spacing: -1px;
          margin-bottom: 24px;
        }
        
        @media (max-width: 768px) {
          .hero-headline {
            font-size: 42px;
          }
        }
        
        .hero-description {
          font-size: 17px;
          color: var(--text-muted);
          margin-bottom: 36px;
          max-width: 580px;
          line-height: 1.7;
        }
        
        .hero-actions {
          display: flex;
          gap: 16px;
          margin-bottom: 48px;
          flex-wrap: wrap;
        }
        
        @media (max-width: 480px) {
          .hero-actions {
            flex-direction: column;
            width: 100%;
          }
          .hero-actions a {
            justify-content: center;
          }
        }
        
        .hero-stats {
          display: flex;
          gap: 40px;
          border-top: 1px solid var(--border-light);
          padding-top: 24px;
          width: 100%;
          max-width: 500px;
        }
        
        @media (max-width: 1024px) {
          .hero-stats {
            justify-content: center;
          }
        }
        
        @media (max-width: 480px) {
          .hero-stats {
            gap: 20px;
          }
        }
        
        .stat-item {
          display: flex;
          flex-direction: column;
        }
        
        .stat-number {
          font-family: var(--font-serif);
          font-size: 24px;
          font-weight: 700;
          color: var(--color-accent);
        }
        
        .stat-label {
          font-size: 12px;
          color: var(--text-light);
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-top: 4px;
        }
        
        /* Collage Visual Styling */
        .hero-visual {
          display: flex;
          justify-content: center;
          align-items: center;
        }
        
        .collage-container {
          position: relative;
          width: 100%;
          max-width: 460px;
          height: 480px;
        }
        
        @media (max-width: 1024px) {
          .collage-container {
            height: 420px;
            max-width: 400px;
            margin-top: 20px;
          }
        }
        
        .glow-orb {
          position: absolute;
          width: 250px;
          height: 250px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(var(--color-gold-rgb), 0.25) 0%, transparent 70%);
          filter: blur(20px);
          top: 10%;
          left: 10%;
          z-index: 0;
          animation: float 8s ease-in-out infinite alternate;
        }
        
        .image-wrapper {
          position: absolute;
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: var(--shadow-lg);
          background-color: var(--bg-card);
          transition: transform var(--transition-spring), box-shadow var(--transition-normal);
        }
        
        .image-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform var(--transition-slow);
        }
        
        .image-wrapper:hover {
          transform: scale(1.03) translateY(-5px);
          box-shadow: var(--shadow-gold), 0 20px 40px rgba(0,0,0,0.15);
        }
        
        .image-wrapper:hover img {
          transform: scale(1.08);
        }
        
        /* Main Image */
        .main-image-wrap {
          width: 75%;
          height: 75%;
          top: 5%;
          left: 5%;
          z-index: 2;
          border: 4px solid var(--bg-card);
        }
        
        .image-overlay-gold {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to bottom, transparent, rgba(var(--color-gold-rgb), 0.15));
          pointer-events: none;
          mix-blend-mode: color-burn;
        }
        
        /* Floating Pastry */
        .float-image-1 {
          width: 48%;
          height: 48%;
          bottom: 2%;
          right: -2%;
          z-index: 3;
          border: 4px solid var(--bg-card);
          animation: float 5s ease-in-out infinite alternate;
        }
        
        /* Floating Matcha */
        .float-image-2 {
          width: 38%;
          height: 38%;
          top: -5%;
          right: 5%;
          z-index: 1;
          border: 3px solid var(--bg-card);
          animation: float 6s ease-in-out infinite alternate-reverse;
        }
        
        /* Floating Badge Card */
        .floating-badge-card {
          position: absolute;
          bottom: 12%;
          left: -8%;
          background-color: var(--bg-card);
          border: 1px solid var(--border-light);
          padding: 16px 20px;
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-lg);
          z-index: 4;
          display: flex;
          flex-direction: column;
          animation: float 4s ease-in-out infinite alternate;
        }
        
        @media (max-width: 480px) {
          .floating-badge-card {
            left: 2%;
            bottom: 5%;
          }
        }
        
        .badge-title {
          font-family: var(--font-serif);
          font-size: 16px;
          font-weight: 700;
          color: var(--text-main);
        }
        
        .badge-subtitle {
          font-size: 11px;
          color: var(--color-accent);
          text-transform: uppercase;
          letter-spacing: 1px;
          font-weight: 600;
          margin-top: 4px;
        }
      `}} />
    </section>
  );
}
