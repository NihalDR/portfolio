import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import OpenSource from './components/OpenSource';
import Patents from './components/Patents';
import Achievements from './components/Achievements';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen overflow-x-clip text-ink">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar />

      {/* Canonical editorial portfolio order matching Navbar & Footer 1-to-1 */}
      <main id="main-content" className="overflow-x-clip">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <OpenSource />
        <Patents />
        <Achievements />
        <Certificates />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default App;
