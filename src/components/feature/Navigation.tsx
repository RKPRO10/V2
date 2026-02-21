import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { label: 'Accueil', id: 'accueil' },
  { label: 'Services', id: 'services' },
  { label: 'Tarifs', id: 'tarifs' },
  { label: 'Devis', id: 'devis' },
  { label: 'Contact', id: 'contact' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const ticking = useRef(false);

  // Gestion ultra-performante du scroll
  useEffect(() => {
    const handleScroll = () => {
      if (!ticking.current) {
        ticking.current = true;
        requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);
          ticking.current = false;
        });
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    setIsMobileMenuOpen(false); // Ferme le menu mobile après un clic
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed left-0 right-0 z-50 transition-all duration-700 ease-out ${
        isScrolled 
          ? 'glass-nav top-2 md:top-4 mx-2 md:mx-4 md:mx-auto md:max-w-5xl rounded-full bg-[#0a0a1a]/60 backdrop-blur-lg border border-white/10' 
          : 'bg-transparent top-0'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 py-3 md:py-4">
        <div className="flex items-center justify-between relative">
          
          {/* Logo */}
          <motion.div whileHover={{ scale: 1.05 }} className="cursor-pointer z-20">
            <img 
              src="https://static.readdy.ai/image/1d5f3ec07d15a3c1d88718a0526291e6/97311079592493efaa78f79de55570e7.png" 
              alt="Studio Média Logo" 
              className="h-9 md:h-12 w-auto"
              loading="eager"
              decoding="async"
            />
          </motion.div>

          {/* Navigation Desktop (Sémantique avec ul/li) */}
          <div className="hidden md:flex items-center justify-center absolute left-0 right-0">
            <ul className="flex items-center space-x-8">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className="text-white/80 hover:text-purple-400 hover:scale-110 transition-all duration-300 cursor-pointer whitespace-nowrap font-medium"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Boutons de droite (Burger Mobile + Bouton Réserver) */}
          <div className="flex items-center gap-4 z-20">
            {/* Bouton Réserver (Styles Tailwind) */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('devis')}
              className="relative px-4 py-2 text-sm md:px-6 md:py-3 md:text-base bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-full cursor-pointer whitespace-nowrap overflow-hidden group 
                         shadow-[0_0_20px_rgba(139,92,246,0.5)] hover:shadow-[0_0_30px_rgba(59,130,246,0.6)] transition-shadow duration-300"
            >
              <span className="relative z-10">Réserver</span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-700 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.button>

            {/* Menu Burger (Mobile Uniquement) */}
            <button 
              className="md:hidden text-white text-2xl p-2 focus:outline-none"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              <i className={isMobileMenuOpen ? "ri-close-line" : "ri-menu-line"}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Menu Déroulant Mobile (Framer Motion) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0a0a1a]/95 backdrop-blur-xl border-t border-white/10 overflow-hidden rounded-b-3xl"
          >
            <ul className="flex flex-col items-center py-6 space-y-6">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className="text-white text-lg hover:text-purple-400 transition-colors duration-300"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}