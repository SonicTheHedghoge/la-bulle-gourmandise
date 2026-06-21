import React, { useState, useEffect } from 'react';
import Logo from './Logo';
import { Sun, Moon, Menu, X, Instagram } from 'lucide-react';

export default function Navbar() {
  const [theme, setTheme] = useState('light');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Sync theme with HTML attribute
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  // Listen to scroll to add glassmorphic sticky state
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Accueil', href: '#accueil' },
    { label: 'Notre Histoire', href: '#histoire' },
    { label: 'Notre Menu', href: '#menu' },
    { label: 'Galerie', href: '#galerie' },
    { label: 'Nous Visiter', href: '#visiter' },
  ];

  return (
    <header className={`navbar-header ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-container">
        
        {/* Brand Identity */}
        <a href="#accueil" className="navbar-brand">
          <Logo size={42} />
          <div className="brand-text-wrap">
            <span className="brand-title">La Bulle</span>
            <span className="brand-subtitle">Gourmandise</span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="nav-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions (Theme & Instagram & Mobile Toggle) */}
        <div className="navbar-actions">
          {/* Theme Toggler */}
          <button 
            onClick={toggleTheme} 
            className="action-btn theme-toggle"
            aria-label="Changer de thème"
            title={theme === 'light' ? 'Activer le mode nuit' : 'Activer le mode jour'}
          >
            {theme === 'light' ? (
              <Moon size={20} className="icon-theme animate-spin-once" />
            ) : (
              <Sun size={20} className="icon-theme animate-spin-once" />
            )}
          </button>

          {/* Social Instagram Link */}
          <a 
            href="https://www.instagram.com/labullegourmandise/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="action-btn instagram-link"
            aria-label="Instagram"
          >
            <Instagram size={20} />
          </a>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="action-btn mobile-menu-toggle"
            aria-label="Menu principal"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Navigation */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'drawer-open' : ''}`}>
        <nav className="mobile-nav">
          <ul className="mobile-nav-list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a 
                  href={link.href} 
                  className="mobile-nav-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mobile-drawer-footer">
            <p>La Bulle Gourmandise • Djerba</p>
            <a 
              href="https://www.instagram.com/labullegourmandise/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="mobile-instagram-btn"
            >
              <Instagram size={18} /> @labullegourmandise
            </a>
          </div>
        </nav>
      </div>

      {/* CSS specific to Navbar - Inline style block to keep it contained */}
      <style dangerouslySetInnerHTML={{__html: `
        .navbar-header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          background: transparent;
          border-bottom: 1px solid transparent;
          transition: background-color var(--transition-normal), border-color var(--transition-normal), backdrop-filter var(--transition-normal);
        }
        
        .navbar-scrolled {
          background-color: var(--bg-glass);
          backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border-light);
          box-shadow: var(--shadow-sm);
        }
        
        .navbar-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 80px;
          transition: height var(--transition-normal);
        }
        
        .navbar-scrolled .navbar-container {
          height: 70px;
        }
        
        .navbar-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
        }
        
        .brand-text-wrap {
          display: flex;
          flex-direction: column;
          line-height: 1;
        }
        
        .brand-title {
          font-family: var(--font-serif);
          font-size: 20px;
          font-weight: 700;
          color: var(--text-main);
          letter-spacing: 0.5px;
        }
        
        .brand-subtitle {
          font-family: var(--font-sans);
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 2px;
          color: var(--color-accent);
          margin-top: 2px;
        }
        
        .nav-list {
          display: flex;
          gap: 32px;
          list-style: none;
        }
        
        .nav-link {
          font-family: var(--font-sans);
          font-size: 14px;
          font-weight: 500;
          color: var(--text-muted);
          position: relative;
          padding: 8px 0;
        }
        
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 1.5px;
          background-color: var(--color-accent);
          transition: width var(--transition-normal);
        }
        
        .nav-link:hover {
          color: var(--text-main);
        }
        
        .nav-link:hover::after {
          width: 100%;
        }
        
        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        
        .action-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: var(--radius-full);
          border: 1px solid var(--border-light);
          color: var(--text-muted);
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        
        .action-btn:hover {
          color: var(--text-main);
          border-color: var(--color-accent);
          background-color: rgba(var(--color-gold-rgb), 0.05);
        }
        
        .mobile-menu-toggle {
          display: none;
        }
        
        /* Mobile Drawer */
        .mobile-drawer {
          position: fixed;
          top: 80px;
          left: 0;
          width: 100%;
          height: 0;
          background-color: var(--bg-app);
          overflow: hidden;
          transition: height var(--transition-normal) cubic-bezier(0.16, 1, 0.3, 1);
          border-bottom: 0px solid var(--border-light);
        }
        
        .drawer-open {
          height: calc(100vh - 80px);
          border-bottom: 1px solid var(--border-light);
        }
        
        .mobile-nav {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 100%;
          padding: 40px 24px;
        }
        
        .mobile-nav-list {
          display: flex;
          flex-direction: column;
          gap: 24px;
          list-style: none;
        }
        
        .mobile-nav-link {
          font-family: var(--font-serif);
          font-size: 28px;
          font-weight: 600;
          color: var(--text-main);
        }
        
        .mobile-drawer-footer {
          border-top: 1px solid var(--border-light);
          padding-top: 24px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          color: var(--text-light);
          font-size: 14px;
        }
        
        .mobile-instagram-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--color-accent);
          font-weight: 500;
        }
        
        @media (max-width: 900px) {
          .desktop-nav {
            display: none;
          }
          .mobile-menu-toggle {
            display: inline-flex;
          }
        }
      `}} />
    </header>
  );
}
