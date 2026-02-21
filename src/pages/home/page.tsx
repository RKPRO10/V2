import { motion } from 'framer-motion';
import { lazy, Suspense } from 'react';
import Navigation from '../../components/feature/Navigation';
import HeroSection from './components/HeroSection';

const RealisationsSection = lazy(() => import('./components/RealisationsSection'));
const ServicesSection = lazy(() => import('./components/ServicesSection'));
const TarifsSection = lazy(() => import('./components/TarifsSection'));
const DevisSection = lazy(() => import('./components/DevisSection'));
const ContactSection = lazy(() => import('./components/ContactSection'));
const Footer = lazy(() => import('../../components/feature/Footer'));

// Composant léger pour remplacer le "null" et éviter les sauts d'écran au chargement des sections
const SectionLoader = () => (
  <div className="w-full h-32 flex items-center justify-center bg-[#0a0a1a]">
    <div className="w-8 h-8 border-2 border-purple-600 border-t-transparent rounded-full animate-spin" />
  </div>
);

export default function HomePage() {
  // Le useState(isLoading), useEffect et useMemo(isMobile) ont été retirés 
  // car ils ralentissaient l'expérience et alourdissaient le code.

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen bg-[#0a0a1a] relative"
    >
      {/* Ambient background orbs 
        Optimisation : 'hidden md:block' gère l'affichage mobile/desktop directement en CSS
      */}
      <div 
        className="hidden md:block fixed inset-0 pointer-events-none overflow-hidden z-0" 
        style={{ contain: 'strict' }}
      >
        <div className="absolute top-[10%] left-[15%] w-[500px] h-[500px] rounded-full bg-purple-600/[0.03] blur-[120px] animate-ambient" style={{ willChange: 'transform, opacity' }}></div>
        <div className="absolute top-[50%] right-[10%] w-[600px] h-[600px] rounded-full bg-blue-600/[0.03] blur-[140px] animate-ambient-slow" style={{ willChange: 'transform, opacity' }}></div>
        <div className="absolute bottom-[10%] left-[40%] w-[400px] h-[400px] rounded-full bg-indigo-600/[0.02] blur-[100px] animate-ambient" style={{ willChange: 'transform, opacity' }}></div>
      </div>

      <Navigation />
      
      <main className="relative z-10">
        <HeroSection />
        
        {/* Les sections suivantes se chargent à la volée avec une transition fluide */}
        <Suspense fallback={<SectionLoader />}>
          <RealisationsSection />
          <ServicesSection />
          <TarifsSection />
          <DevisSection />
          <ContactSection />
        </Suspense>
      </main>
      
      <Suspense fallback={<SectionLoader />}>
        <Footer />
      </Suspense>
    </motion.div>
  );
}