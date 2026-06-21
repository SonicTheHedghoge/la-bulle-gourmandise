import React from 'react';
import Logo from './Logo';
import { Instagram, Facebook, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <div className="container footer-container">
        
        {/* Brand Block */}
        <div className="footer-brand-block">
          <Logo size={56} className="footer-logo" />
          <h2 className="footer-brand-title">La Bulle Gourmandise</h2>
          <p className="footer-brand-tagline">📍 Djerba • Un magnifique lieu pour savourer le meilleur</p>
          
          <div className="footer-social-row">
            <a 
              href="https://www.instagram.com/labullegourmandise/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
            <a 
              href="https://www.facebook.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="Facebook"
            >
              <Facebook size={18} />
            </a>
          </div>
        </div>

        {/* Links Grid */}
        <div className="footer-nav-block">
          <ul className="footer-nav-links">
            <li><a href="#accueil">Accueil</a></li>
            <li><a href="#histoire">Notre Histoire</a></li>
            <li><a href="#menu">Notre Menu</a></li>
            <li><a href="#galerie">Galerie</a></li>
            <li><a href="#visiter">Nous Visiter</a></li>
          </ul>
        </div>

        {/* Copyright */}
        <div className="footer-copyright-block">
          <p className="copyright-text">
            &copy; {currentYear} La Bulle Gourmandise. Tous droits réservés.
          </p>
          <p className="credit-text">
            Fait avec <Heart size={10} className="heart-icon" /> pour la haute gastronomie à Djerba.
          </p>
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .footer-section {
          background-color: var(--bg-card);
          border-top: 1px solid var(--border-light);
          padding: 60px 0 30px;
          position: relative;
        }
        
        .footer-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 40px;
        }
        
        .footer-brand-block {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          max-width: 420px;
        }
        
        .footer-logo {
          margin-bottom: 16px;
        }
        
        .footer-brand-title {
          font-family: var(--font-serif);
          font-size: 26px;
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 8px;
        }
        
        .footer-brand-tagline {
          font-size: 14px;
          color: var(--text-muted);
          margin-bottom: 20px;
        }
        
        .footer-social-row {
          display: flex;
          gap: 12px;
        }
        
        .footer-social-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid var(--border-light);
          color: var(--text-muted);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-fast);
        }
        
        .footer-social-btn:hover {
          color: var(--text-main);
          border-color: var(--color-accent);
          background-color: rgba(var(--color-gold-rgb), 0.05);
          transform: translateY(-2px);
        }
        
        /* Links Block */
        .footer-nav-block {
          width: 100%;
          border-top: 1px solid var(--border-light);
          border-bottom: 1px solid var(--border-light);
          padding: 20px 0;
        }
        
        .footer-nav-links {
          display: flex;
          justify-content: center;
          gap: 40px;
          list-style: none;
          flex-wrap: wrap;
        }
        
        @media (max-width: 480px) {
          .footer-nav-links {
            gap: 20px;
          }
        }
        
        .footer-nav-links a {
          font-size: 14px;
          font-weight: 500;
          color: var(--text-muted);
          transition: color var(--transition-fast);
        }
        
        .footer-nav-links a:hover {
          color: var(--color-accent);
        }
        
        /* Copyright Block */
        .footer-copyright-block {
          text-align: center;
          font-size: 13px;
          color: var(--text-light);
        }
        
        .copyright-text {
          margin-bottom: 6px;
        }
        
        .credit-text {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
        }
        
        .heart-icon {
          color: #DC2626;
          fill: #DC2626;
          display: inline;
        }
      `}} />
    </footer>
  );
}
