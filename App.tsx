import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Menu from './components/Menu';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-200">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Menu />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;