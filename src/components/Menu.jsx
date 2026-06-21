import React, { useState } from 'react';
import { Coffee, Cake, Compass, Award } from 'lucide-react';

const MENU_ITEMS = [
  // Pâtisseries (Sweet)
  {
    id: 1,
    name: 'Cinnamon Roll Signature',
    category: 'sweets',
    description: 'Moelleux brioché à la cannelle de Ceylan, surmonté d\'un glaçage onctueux au cream cheese.',
    price: '7.5 DT',
    featured: true,
    image: '/assets/cinnamon_roll.jpg',
  },
  {
    id: 2,
    name: 'Le Paris-Djerba',
    category: 'sweets',
    description: 'Pâte à chou croustillante, mousseline pralinée aux noisettes et éclats d\'amandes torréfiées de Djerba.',
    price: '9.5 DT',
    featured: false,
  },
  {
    id: 3,
    name: 'Tartelette Citron Meringuée',
    category: 'sweets',
    description: 'Pâte sablée croquante, crème de citron vert acidulée et meringue italienne dorée au chalumeau.',
    price: '8.5 DT',
    featured: false,
  },
  {
    id: 4,
    name: 'Croissant d\'Or au Beurre',
    category: 'sweets',
    description: 'Feuilletage traditionnel pur beurre charentais AOP, croustillant et fondant à la fois.',
    price: '4.5 DT',
    featured: false,
  },
  {
    id: 5,
    name: 'Entremet Chocolat Intense',
    category: 'sweets',
    description: 'Biscuit sacher cacao, mousse au chocolat noir 72% Valrhona et glaçage miroir brillant.',
    price: '10.5 DT',
    featured: false,
  },

  // Salé (Savory)
  {
    id: 6,
    name: 'Croissant Salé au Saumon',
    category: 'savory',
    description: 'Croissant garni de saumon fumé d\'Écosse, cream cheese parfumé à l\'aneth fraîche et concombre croquant.',
    price: '14.0 DT',
    featured: false,
  },
  {
    id: 7,
    name: 'Focaccia Burrata & Pesto',
    category: 'savory',
    description: 'Focaccia maison à l\'huile d\'olive, burrata crémeuse, pesto de basilic frais et tomates cerises confites.',
    price: '11.5 DT',
    featured: false,
  },
  {
    id: 8,
    name: 'Quiche Forestière à la Truffe',
    category: 'savory',
    description: 'Appareil crémeux aux œufs frais, champignons des bois sautés et éclats de truffe noire d\'été.',
    price: '12.5 DT',
    featured: false,
  },

  // Matcha Specialties
  {
    id: 9,
    name: 'Blueberry Matcha Latte',
    category: 'matcha',
    description: 'Matcha de cérémonie bio d\'Uji, coulis de myrtilles sauvages cuisiné maison et lait crémeux frappé.',
    price: '9.5 DT',
    featured: true,
    image: '/assets/matcha_drinks.jpg',
  },
  {
    id: 10,
    name: 'Coconut Matcha Latte',
    category: 'matcha',
    description: 'Premium matcha frappé avec du lait de coco biologique pressé à froid pour une douceur exotique.',
    price: '9.0 DT',
    featured: false,
  },
  {
    id: 11,
    name: 'Passion Fruit Matcha Latte',
    category: 'matcha',
    description: 'Le mariage audacieux et rafraîchissant de la pulpe acidulée de fruit de la passion et de la force du matcha.',
    price: '9.5 DT',
    featured: false,
  },

  // Coffee & Teas
  {
    id: 12,
    name: 'Espresso Double Origin',
    category: 'coffee',
    description: 'Extraction soignée de notre blend de cafés 100% Arabica, notes de chocolat noir et de noisette.',
    price: '4.5 DT',
    featured: false,
  },
  {
    id: 13,
    name: 'Latte Macchiato Caramel',
    category: 'coffee',
    description: 'Mousse de lait onctueuse, espresso intense et caramel au beurre salé fait maison.',
    price: '6.5 DT',
    featured: false,
  },
  {
    id: 14,
    name: 'Chocolat Chaud Grand Cru',
    category: 'coffee',
    description: 'Chocolat fondu à l\'ancienne aux trois cacaos d\'origine, surmonté d\'une crème fouettée vanillée.',
    price: '8.0 DT',
    featured: false,
  },
  {
    id: 15,
    name: 'Thé Vert Menthe de Djerba',
    category: 'coffee',
    description: 'Thé vert infusé aux feuilles de menthe fraîches locales et pignons de pin torréfiés.',
    price: '5.5 DT',
    featured: false,
  }
];

export default function Menu() {
  const [activeFilter, setActiveFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'Tout voir' },
    { id: 'sweets', label: 'Sucré' },
    { id: 'savory', label: 'Salé' },
    { id: 'matcha', label: 'Spécialités Matcha' },
    { id: 'coffee', label: 'Café & Boissons' },
  ];

  const filteredItems = activeFilter === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeFilter);

  // Group items that are not featured for the list view
  const featuredItems = filteredItems.filter(item => item.featured);
  const regularItems = filteredItems.filter(item => !item.featured);

  return (
    <section id="menu" className="menu-section section-padding">
      <div className="container">
        
        <div className="section-title-wrap">
          <span className="section-subtitle">Carte Gourmande</span>
          <h2 className="section-title">Nos Délices Créations</h2>
        </div>

        {/* Filter Navigation */}
        <div className="menu-filters">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`filter-tab-btn ${activeFilter === cat.id ? 'active-tab' : ''}`}
            >
              {cat.id === 'sweets' && <Cake size={14} className="tab-icon" />}
              {cat.id === 'coffee' && <Coffee size={14} className="tab-icon" />}
              {cat.label}
            </button>
          ))}
        </div>

        {/* Featured Items Grid (Large cards with photos) */}
        {featuredItems.length > 0 && (
          <div className="featured-menu-grid">
            {featuredItems.map((item) => (
              <div key={item.id} className="featured-card">
                <div className="featured-img-wrap">
                  <img src={item.image} alt={item.name} />
                  <div className="featured-badge">
                    <Award size={14} />
                    <span>Incontournable</span>
                  </div>
                </div>
                <div className="featured-info">
                  <div className="featured-header">
                    <h3 className="featured-name">{item.name}</h3>
                    <span className="featured-price">{item.price}</span>
                  </div>
                  <p className="featured-desc">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Regular Menu List (Dotted line menu layout - extremely premium and elegant) */}
        <div className="menu-list-container">
          <div className="menu-list-grid">
            {regularItems.map((item) => (
              <div key={item.id} className="menu-list-item">
                <div className="item-title-row">
                  <span className="item-name">{item.name}</span>
                  <span className="item-leader-dots"></span>
                  <span className="item-price">{item.price}</span>
                </div>
                <p className="item-description">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Local Disclaimer */}
        <div className="menu-disclaimer">
          <p>* Toutes nos pâtisseries sont préparées quotidiennement dans notre atelier à Djerba avec des ingrédients d'origine contrôlée.</p>
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .menu-section {
          background-color: var(--bg-app);
          position: relative;
        }
        
        /* Filters */
        .menu-filters {
          display: flex;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 50px;
        }
        
        .filter-tab-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          border-radius: var(--radius-full);
          border: 1px solid var(--border-light);
          background-color: var(--bg-card);
          color: var(--text-muted);
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        
        .filter-tab-btn:hover {
          border-color: var(--color-accent);
          color: var(--text-main);
          background-color: var(--bg-card-hover);
        }
        
        .active-tab {
          background: linear-gradient(135deg, var(--color-accent) 0%, var(--color-secondary) 100%);
          color: #FFFFFF !important;
          border-color: transparent !important;
          box-shadow: var(--shadow-sm);
        }
        
        .tab-icon {
          flex-shrink: 0;
        }
        
        /* Featured Grid */
        .featured-menu-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          margin-bottom: 50px;
        }
        
        @media (max-width: 768px) {
          .featured-menu-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
        }
        
        .featured-card {
          background-color: var(--bg-card);
          border-radius: var(--radius-lg);
          overflow: hidden;
          border: 1px solid var(--border-light);
          box-shadow: var(--shadow-sm);
          display: flex;
          flex-direction: column;
          transition: transform var(--transition-spring), box-shadow var(--transition-normal);
        }
        
        .featured-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-gold), var(--shadow-md);
        }
        
        .featured-img-wrap {
          position: relative;
          height: 240px;
          overflow: hidden;
        }
        
        .featured-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform var(--transition-slow);
        }
        
        .featured-card:hover .featured-img-wrap img {
          transform: scale(1.05);
        }
        
        .featured-badge {
          position: absolute;
          top: 16px;
          left: 16px;
          background: linear-gradient(135deg, var(--color-accent) 0%, var(--color-secondary) 100%);
          color: #FFFFFF;
          padding: 6px 12px;
          border-radius: var(--radius-full);
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.15);
        }
        
        .featured-info {
          padding: 24px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }
        
        .featured-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: 12px;
          gap: 16px;
        }
        
        .featured-name {
          font-size: 20px;
          font-weight: 700;
          color: var(--text-main);
        }
        
        .featured-price {
          font-family: var(--font-serif);
          font-size: 18px;
          font-weight: 700;
          color: var(--color-accent);
          white-space: nowrap;
        }
        
        .featured-desc {
          font-size: 14px;
          color: var(--text-muted);
          line-height: 1.6;
        }
        
        /* Regular list layout (Dotted leaders) */
        .menu-list-container {
          background-color: var(--bg-card);
          padding: 40px;
          border-radius: var(--radius-lg);
          border: 1px solid var(--border-light);
          box-shadow: var(--shadow-sm);
        }
        
        @media (max-width: 480px) {
          .menu-list-container {
            padding: 24px;
          }
        }
        
        .menu-list-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          column-gap: 60px;
          row-gap: 32px;
        }
        
        @media (max-width: 900px) {
          .menu-list-grid {
            grid-template-columns: 1fr;
            row-gap: 28px;
          }
        }
        
        .menu-list-item {
          display: flex;
          flex-direction: column;
          transition: transform var(--transition-fast);
        }
        
        .menu-list-item:hover {
          transform: translateX(4px);
        }
        
        .item-title-row {
          display: flex;
          align-items: baseline;
          margin-bottom: 6px;
        }
        
        .item-name {
          font-family: var(--font-serif);
          font-size: 17px;
          font-weight: 700;
          color: var(--text-main);
        }
        
        .item-leader-dots {
          flex-grow: 1;
          border-bottom: 1.5px dotted var(--border-light);
          margin: 0 12px;
          position: relative;
          top: -4px;
        }
        
        .item-price {
          font-family: var(--font-sans);
          font-weight: 600;
          color: var(--color-accent);
          font-size: 15px;
        }
        
        .item-description {
          font-size: 13px;
          color: var(--text-muted);
          line-height: 1.5;
          max-width: 90%;
        }
        
        .menu-disclaimer {
          text-align: center;
          margin-top: 40px;
          font-size: 13px;
          color: var(--text-light);
          font-style: italic;
        }
      `}} />
    </section>
  );
}
