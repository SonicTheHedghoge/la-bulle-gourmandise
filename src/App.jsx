import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Story from './components/Story';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Visit from './components/Visit';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      {/* Sticky Top Header */}
      <Navbar />

      {/* Main Sections */}
      <main>
        {/* Welcome & Collage */}
        <Hero />

        {/* Narrative & History */}
        <Story />

        {/* Dynamic Card & Price List */}
        <Menu />

        {/* Interactive Photo Lightbox Grid */}
        <Gallery />

        {/* Locations, Hours & Inquiries */}
        <Visit />
      </main>

      {/* Dynamic Footer */}
      <Footer />
    </>
  );
}
