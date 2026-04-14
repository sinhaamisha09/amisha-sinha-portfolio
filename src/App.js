import React from 'react';
import CustomCursor from './components/CustomCursor';
import Nav from './components/Nav';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import Achievements from './components/sections/Achievements';
import TravelMap from './components/TravelMap';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';
import portfolioData from './portfolioData';
import resumeData from './resumeData'; // Preserved for legacy TravelMap schema

function App() {
  return (
    <div
      className="min-h-screen antialiased"
      style={{ background: '#080810', color: '#f0f0fa' }}
    >
      {/* Global cursor */}
      <CustomCursor />

      {/* Floating navigation */}
      <Nav />

      {/* Sections */}
      <main>
        <Hero data={portfolioData} />
        <About data={portfolioData} />
        <Experience data={portfolioData} />
        <Projects data={portfolioData} />
        <Skills data={portfolioData} />
        <Achievements data={portfolioData} />
        {/* Pass legacy resumeData to preserve coordinates and nested schema */}
        <div id="travel">
            <TravelMap resumeData={resumeData} />
        </div>
        <Testimonials data={portfolioData} />
        <Contact data={portfolioData} />
      </main>
    </div>
  );
}

export default App;
