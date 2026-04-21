import { useEffect } from 'react';
import { useCursor } from './hooks/useCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import ContentShowcase from './components/ContentShowcase';
import BrandScroll from './components/BrandScroll';
import Collaborations from './components/Collaborations';
import About from './components/About';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

export default function App() {
  useCursor();

  return (
    <div className="relative min-h-screen bg-brand-dark text-white overflow-x-hidden">
      {/* Custom Cursor (desktop only) */}
      <div className="cursor hidden md:block" />
      <div className="cursor-follower hidden md:block" />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main>
        <Hero />
        <Stats />
        <BrandScroll />
        <ContentShowcase />
        <Collaborations />
        <About />
        <Services />
        <Contact />
      </main>

      <Footer />

      {/* Floating Buttons */}
      <FloatingButtons />
    </div>
  );
}
