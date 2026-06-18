import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = [
  { name: 'Home',       id: null },
  { name: 'About',      id: 'about' },
  { name: 'Experience', id: 'experience' },
  { name: 'Projects',   id: 'projects' },
  { name: 'Skills',     id: 'skills' },
  { name: 'Research',   id: 'research' },
  { name: 'Contact',    id: 'contact' },
];

interface HeaderProps {
  activeSection: string | null;
  onNavigate: (id: string) => void;
  onLogoClick: () => void;
}

const Header = ({ activeSection, onNavigate, onLogoClick }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id: string | null) => {
    setIsMenuOpen(false);
    if (id === null) {
      onLogoClick();
    } else {
      onNavigate(id);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/70 backdrop-blur-md border-b border-white/10">
      {/* Scroll progress bar */}
      <div
        className="absolute top-0 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        <div className="flex justify-between items-center py-3 sm:py-4">
          <button
            onClick={onLogoClick}
            className="text-lg sm:text-xl lg:text-2xl font-bold gradient-text-animated transition-transform duration-300 hover:scale-105 inline-block"
          >
            Rama Shesha Sai
          </button>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navItems.map((item) => {
              const isActive = item.id === null ? activeSection === null : activeSection === item.id;
              return (
                <button
                  key={item.name}
                  onClick={() => handleNav(item.id)}
                  className={`relative text-sm lg:text-base font-medium transition-colors duration-300 group ${
                    isActive ? 'text-blue-400' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {item.name}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Mobile toggle */}
          <button
            className="lg:hidden p-2 -mr-2 text-gray-300 hover:text-white transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>

        {/* Mobile nav */}
        {isMenuOpen && (
          <div className="lg:hidden py-3 border-t border-white/10">
            <nav className="flex flex-col space-y-1">
              {navItems.map((item) => {
                const isActive = item.id === null ? activeSection === null : activeSection === item.id;
                return (
                  <button
                    key={item.name}
                    onClick={() => handleNav(item.id)}
                    className={`font-medium py-2 px-3 rounded-lg transition-all duration-200 text-left ${
                      isActive
                        ? 'text-blue-400 bg-blue-500/10'
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.name}
                  </button>
                );
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
