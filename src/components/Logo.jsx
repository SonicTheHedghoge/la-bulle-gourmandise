import React from 'react';

/**
 * La Bulle Gourmandise Bespoke SVG Logo
 * Designed with a luxury pastry shop & café aesthetic in mind.
 * Features a delicate, floating golden bubble containing the "B" monogram
 * with subtle micro-sparkles.
 */
export default function Logo({ className = '', size = 48 }) {
  return (
    <div 
      className={`logo-container ${className}`} 
      style={{ 
        width: size, 
        height: size, 
        display: 'inline-flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        cursor: 'pointer'
      }}
    >
      <svg 
        viewBox="0 0 100 100" 
        width="100%" 
        height="100%" 
        xmlns="http://www.w3.org/2000/svg"
        className="logo-svg"
      >
        <defs>
          {/* Rich golden gradient for high-end feel */}
          <linearGradient id="gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D97706" />
            <stop offset="35%" stopColor="#FBBF24" />
            <stop offset="70%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#92400E" />
          </linearGradient>
          
          {/* Delicate warm ambient glow */}
          <filter id="gold-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        
        {/* Outer orbital dashed bubble - floating effect */}
        <circle 
          cx="50" 
          cy="50" 
          r="44" 
          fill="none" 
          stroke="url(#gold-grad)" 
          strokeWidth="1" 
          strokeDasharray="2 4" 
          opacity="0.5" 
          className="logo-orbit"
        />
        
        {/* Main liquid bubble boundary */}
        <path 
          d="M 50 14 A 36 36 0 1 1 14 50 A 36 36 0 0 1 50 14" 
          fill="none" 
          stroke="url(#gold-grad)" 
          strokeWidth="2.2" 
          strokeLinecap="round"
          className="logo-bubble-ring"
        />
        
        {/* Sparkling accent stars / tiny bubbles */}
        <circle cx="28" cy="28" r="2" fill="url(#gold-grad)" opacity="0.9" />
        <circle cx="70" cy="32" r="1.5" fill="url(#gold-grad)" opacity="0.7" />
        <circle cx="34" cy="68" r="1.2" fill="url(#gold-grad)" opacity="0.6" />
        <circle cx="68" cy="68" r="2.2" fill="url(#gold-grad)" opacity="0.8" />
        
        {/* Crown sparkle at top-right */}
        <path 
          d="M 75 22 Q 75 25 78 25 Q 75 25 75 28 Q 75 25 72 25 Q 75 25 75 22" 
          fill="url(#gold-grad)" 
          opacity="0.95"
        />
        
        {/* Elegant Serif Monogram "B" */}
        <text 
          x="50" 
          y="58" 
          fontFamily="'Playfair Display', 'Georgia', serif" 
          fontSize="24" 
          fontWeight="700" 
          textAnchor="middle" 
          fill="url(#gold-grad)" 
          filter="url(#gold-glow)"
          style={{ letterSpacing: '-0.5px' }}
        >
          B
        </text>
        
        {/* Under-monogram floral accent line */}
        <path 
          d="M 40 66 Q 50 69 60 66" 
          fill="none" 
          stroke="url(#gold-grad)" 
          strokeWidth="1.2" 
          strokeLinecap="round" 
          opacity="0.8"
        />
        <circle cx="50" cy="67.5" r="1.2" fill="url(#gold-grad)" />
      </svg>
    </div>
  );
}
