import React from 'react';
import { Sparkles, Heart, HelpCircle } from 'lucide-react';

export default function Story() {
  return (
    <section id="histoire" className="story-section section-padding">
      <div className="container story-container">
        
        {/* Left Column: Visual Showcase */}
        <div className="story-visual animate-scroll">
          <div className="story-image-frame">
            <img 
              src="/assets/cinnamon_roll.jpg" 
              alt="Cinnamon roll fraîchement cuit" 
              className="story-main-img"
            />
            <div className="story-image-badge">
              <Sparkles size={16} className="badge-icon-gold" />
              <span>Fraîcheur Quotidienne</span>
            </div>
            
            {/* Soft decorative shadow block */}
            <div className="story-decorative-box"></div>
          </div>
        </div>

        {/* Right Column: Narrative */}
        <div className="story-content">
          <span className="section-subtitle">Notre Histoire</span>
          <h2 className="section-title story-title">Une Douce Parenthèse à Djerba</h2>
          
          <p className="story-paragraph highlight-text">
            Né de l'amour de la haute pâtisserie et de la convivialité djerbienne, <em>La Bulle Gourmandise</em> est bien plus qu'un salon de thé : c'est un sanctuaire culinaire.
          </p>
          
          <p className="story-paragraph">
            Chaque jour, notre chef pâtissier prépare avec soin des délices artisanaux, alliant techniques traditionnelles et touches contemporaines. Du croustillant de nos viennoiseries feuilletées au moelleux réconfortant de nos rolls à la cannelle, nous mettons un point d'honneur à n'utiliser que des matières premières d'exception.
          </p>

          <p className="story-paragraph">
            Dans notre boutique ensoleillée ou sur notre terrasse paisible, nous vous accueillons pour un petit-déjeuner gourmand, un brunch savoureux ou un goûter suspendu dans le temps.
          </p>

          {/* Values Grid */}
          <div className="story-values">
            <div className="value-card">
              <Heart size={20} className="value-icon" />
              <div className="value-texts">
                <span className="value-title">Fait avec Amour</span>
                <p className="value-desc">Créations cuites sur place quotidiennement avec passion.</p>
              </div>
            </div>

            <div className="value-card">
              <Sparkles size={20} className="value-icon" />
              <div className="value-texts">
                <span className="value-title">Savoir-Faire Gourmet</span>
                <p className="value-desc">Mariage parfait entre l'excellence française et l'accueil tunisien.</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .story-section {
          background-color: var(--bg-card);
          border-top: 1px solid var(--border-light);
          border-bottom: 1px solid var(--border-light);
          position: relative;
        }
        
        .story-container {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 80px;
          align-items: center;
        }
        
        @media (max-width: 1024px) {
          .story-container {
            grid-template-columns: 1fr;
            gap: 50px;
          }
        }
        
        .story-visual {
          position: relative;
          display: flex;
          justify-content: center;
        }
        
        .story-image-frame {
          position: relative;
          width: 100%;
          max-width: 420px;
          border-radius: var(--radius-lg);
          overflow: hidden;
          z-index: 2;
          box-shadow: var(--shadow-lg);
        }
        
        .story-main-img {
          width: 100%;
          height: 520px;
          object-fit: cover;
          transition: transform var(--transition-slow);
        }
        
        .story-image-frame:hover .story-main-img {
          transform: scale(1.04);
        }
        
        .story-image-badge {
          position: absolute;
          bottom: 24px;
          right: 24px;
          background-color: var(--bg-glass);
          backdrop-filter: blur(12px);
          border: 1px solid var(--border-light);
          padding: 10px 20px;
          border-radius: var(--radius-full);
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 600;
          color: var(--text-main);
          box-shadow: var(--shadow-sm);
        }
        
        .badge-icon-gold {
          color: var(--color-accent);
        }
        
        .story-decorative-box {
          position: absolute;
          top: 30px;
          left: -30px;
          width: 100%;
          height: 100%;
          border: 2px solid var(--color-accent);
          border-radius: var(--radius-lg);
          opacity: 0.25;
          z-index: -1;
          pointer-events: none;
        }
        
        @media (max-width: 1024px) {
          .story-decorative-box {
            display: none;
          }
        }
        
        /* Story Content */
        .story-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
        
        .story-title {
          text-align: left;
          margin-bottom: 28px;
        }
        
        .story-title::after {
          left: 0;
          transform: none;
        }
        
        .story-paragraph {
          font-size: 16px;
          color: var(--text-muted);
          line-height: 1.7;
          margin-bottom: 20px;
        }
        
        .highlight-text {
          font-size: 19px;
          font-family: var(--font-serif);
          color: var(--text-main);
          font-style: italic;
          line-height: 1.6;
        }
        
        .story-values {
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
          margin-top: 30px;
          width: 100%;
        }
        
        .value-card {
          display: flex;
          gap: 16px;
          background-color: var(--bg-app);
          padding: 20px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-light);
          transition: transform var(--transition-spring), border-color var(--transition-normal);
        }
        
        .value-card:hover {
          transform: translateY(-2px);
          border-color: var(--color-accent);
        }
        
        .value-icon {
          color: var(--color-accent);
          flex-shrink: 0;
          margin-top: 2px;
        }
        
        .value-texts {
          display: flex;
          flex-direction: column;
        }
        
        .value-title {
          font-family: var(--font-serif);
          font-size: 16px;
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 4px;
        }
        
        .value-desc {
          font-size: 13px;
          color: var(--text-muted);
          line-height: 1.5;
        }
      `}} />
    </section>
  );
}
