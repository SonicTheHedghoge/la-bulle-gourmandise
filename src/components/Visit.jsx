import React, { useState } from 'react';
import { MapPin, Phone, Clock, Mail, Send, CheckCircle } from 'lucide-react';

export default function Visit() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API request
    setTimeout(() => {
      setFormSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }, 800);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section id="visiter" className="visit-section section-padding">
      <div className="container visit-container">
        
        {/* Left: Contact Info cards */}
        <div className="visit-info">
          <span className="section-subtitle">Planifier une visite</span>
          <h2 className="section-title visit-title">Où Nous Trouver ?</h2>
          
          <p className="visit-intro-desc">
            Venez déguster nos gourmandises sucrées et salées dans notre havre de paix. Nous sommes situés dans le quartier le plus dynamique de Djerba.
          </p>

          <div className="info-cards-list">
            {/* Location card */}
            <div className="info-item-card">
              <div className="info-icon-wrapper">
                <MapPin size={20} />
              </div>
              <div className="info-item-content">
                <h3>Notre Adresse</h3>
                <p>Zone Touristique, Houmt Souk</p>
                <p>Djerba, Tunisie</p>
              </div>
            </div>

            {/* Hours card */}
            <div className="info-item-card">
              <div className="info-icon-wrapper">
                <Clock size={20} />
              </div>
              <div className="info-item-content">
                <h3>Horaires d'Ouverture</h3>
                <p><strong>Mardi - Dimanche :</strong> 08:00 - 22:00</p>
                <p><strong>Lundi :</strong> Fermé</p>
              </div>
            </div>

            {/* Phone/Email card */}
            <div className="info-item-card">
              <div className="info-icon-wrapper">
                <Phone size={20} />
              </div>
              <div className="info-item-content">
                <h3>Contact & Réservations</h3>
                <p><strong>Téléphone :</strong> +216 75 650 900</p>
                <p><strong>E-mail :</strong> contact@labullegourmandise.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Message Form card */}
        <div className="visit-form-wrapper">
          <div className="form-card">
            <h3 className="form-title">Écrivez-nous</h3>
            <p className="form-subtitle">Une question, une commande spéciale ou une réservation ? Laissez-nous un message.</p>
            
            {formSubmitted ? (
              <div className="form-success-alert">
                <CheckCircle size={48} className="success-icon" />
                <h4>Message Envoyé !</h4>
                <p>Merci pour votre message. L'équipe de La Bulle Gourmandise vous répondra dans les plus brefs délais.</p>
                <button 
                  onClick={() => setFormSubmitted(false)} 
                  className="btn-gold" 
                  style={{ marginTop: '20px' }}
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Votre Nom</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required 
                    value={formData.name} 
                    onChange={handleInputChange} 
                    placeholder="Ex: Yassine Ben Ali"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Adresse E-mail</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required 
                    value={formData.email} 
                    onChange={handleInputChange} 
                    placeholder="Ex: yassine@mail.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Votre Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows="4" 
                    required 
                    value={formData.message} 
                    onChange={handleInputChange} 
                    placeholder="Décrivez votre demande..."
                  ></textarea>
                </div>

                <button type="submit" className="btn-gold form-submit-btn">
                  <span>Envoyer le Message</span>
                  <Send size={14} />
                </button>
              </form>
            )}
          </div>
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .visit-section {
          background-color: var(--bg-app);
          position: relative;
        }
        
        .visit-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: flex-start;
        }
        
        @media (max-width: 1024px) {
          .visit-container {
            grid-template-columns: 1fr;
            gap: 50px;
          }
        }
        
        /* Info Column */
        .visit-info {
          display: flex;
          flex-direction: column;
        }
        
        .visit-title {
          text-align: left;
          margin-bottom: 24px;
        }
        
        .visit-title::after {
          left: 0;
          transform: none;
        }
        
        .visit-intro-desc {
          font-size: 16px;
          color: var(--text-muted);
          line-height: 1.6;
          margin-bottom: 40px;
        }
        
        .info-cards-list {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        
        .info-item-card {
          display: flex;
          gap: 20px;
          background-color: var(--bg-card);
          padding: 24px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-light);
          box-shadow: var(--shadow-sm);
          transition: transform var(--transition-spring), border-color var(--transition-normal);
        }
        
        .info-item-card:hover {
          transform: translateY(-2px);
          border-color: var(--color-accent);
        }
        
        .info-icon-wrapper {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background-color: rgba(var(--color-gold-rgb), 0.08);
          color: var(--color-accent);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        
        .info-item-content h3 {
          font-family: var(--font-serif);
          font-size: 18px;
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 6px;
        }
        
        .info-item-content p {
          font-size: 14px;
          color: var(--text-muted);
          line-height: 1.5;
        }
        
        /* Form Column */
        .visit-form-wrapper {
          display: flex;
          justify-content: center;
        }
        
        .form-card {
          width: 100%;
          max-width: 500px;
          background-color: var(--bg-card);
          border-radius: var(--radius-lg);
          padding: 40px;
          border: 1px solid var(--border-light);
          box-shadow: var(--shadow-lg);
        }
        
        @media (max-width: 480px) {
          .form-card {
            padding: 24px;
          }
        }
        
        .form-title {
          font-size: 24px;
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 8px;
        }
        
        .form-subtitle {
          font-size: 14px;
          color: var(--text-muted);
          margin-bottom: 30px;
          line-height: 1.5;
        }
        
        /* Form Styling */
        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        
        .form-group label {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        
        .form-group input,
        .form-group textarea {
          width: 100%;
          background-color: var(--bg-app);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-md);
          padding: 14px 18px;
          font-size: 15px;
          color: var(--text-main);
          transition: all var(--transition-fast);
        }
        
        .form-group input:focus,
        .form-group textarea:focus {
          border-color: var(--border-focus);
          background-color: var(--bg-card);
          box-shadow: 0 0 0 4px rgba(var(--color-gold-rgb), 0.1);
        }
        
        .form-submit-btn {
          margin-top: 10px;
          justify-content: center;
          width: 100%;
        }
        
        /* Success state */
        .form-success-alert {
          text-align: center;
          padding: 20px 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          animation: fadeIn 0.4s ease-out;
        }
        
        .success-icon {
          color: #10B981;
          margin-bottom: 20px;
          animation: float 4s ease-in-out infinite alternate;
        }
        
        .form-success-alert h4 {
          font-family: var(--font-serif);
          font-size: 22px;
          margin-bottom: 10px;
        }
        
        .form-success-alert p {
          color: var(--text-muted);
          font-size: 14px;
          line-height: 1.6;
          max-width: 320px;
        }
      `}} />
    </section>
  );
}
