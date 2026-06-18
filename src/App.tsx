import React, { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { MotionConfig, motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import SectionHub from './components/SectionHub';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Research from './components/Research';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import GlowCursor from './components/GlowCursor';
import SplashScreen from './components/SplashScreen';
import SideNav from './components/SideNav';
import AuroraBackground from './components/AuroraBackground';
import NetworkTopology from './components/NetworkTopology';

const sectionLabels: Record<string, string> = {
  about: 'About',
  experience: 'Experience',
  projects: 'Projects',
  skills: 'Skills',
  research: 'Research',
  education: 'Education',
  contact: 'Contact',
};

function App() {
  const [splashDone, setSplashDone] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const openSection = (id: string) => {
    if (id === '__home__') { closeSection(); return; }
    setActiveSection(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const closeSection = () => {
    setActiveSection(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      {!splashDone && <SplashScreen onComplete={() => setSplashDone(true)} />}
      <div className="min-h-screen bg-[#0a0a0a]">
        <AuroraBackground />
        <NetworkTopology />
        <GlowCursor />
        <SideNav activeSection={activeSection} onNavigate={openSection} />
        <Header
          activeSection={activeSection}
          onNavigate={openSection}
          onLogoClick={closeSection}
        />

        <AnimatePresence mode="wait">
          {activeSection === null ? (
            <motion.div
              key="hub"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
            >
              <Hero onNavigate={openSection} />
              <SectionHub onSelect={openSection} />
            </motion.div>
          ) : (
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="pt-16"
            >
              {/* Back breadcrumb */}
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
                <button
                  onClick={closeSection}
                  className="inline-flex items-center gap-1.5 text-gray-500 hover:text-white transition-colors text-sm font-medium group"
                >
                  <ChevronLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                  Portfolio
                  <span className="text-gray-700 mx-1">/</span>
                  <span className="text-white">{sectionLabels[activeSection]}</span>
                </button>
              </div>

              {activeSection === 'about'      && <About />}
              {activeSection === 'experience' && <Experience />}
              {activeSection === 'projects'   && <Projects />}
              {activeSection === 'skills'     && <Skills />}
              {activeSection === 'research'   && <Research />}
              {activeSection === 'education'  && <Education />}
              {activeSection === 'contact'    && <Contact />}
            </motion.div>
          )}
        </AnimatePresence>

        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  );
}

export default App;
