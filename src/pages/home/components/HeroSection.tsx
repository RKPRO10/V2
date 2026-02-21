import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useCallback, useState } from 'react';
import Button from '../../../components/base/Button';

export default function HeroSection() {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const [videoLoaded, setVideoLoaded] = useState(false);

  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <section 
      id="accueil" 
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      onMouseEnter={() => { if (!videoLoaded) setVideoLoaded(true); }}
      onTouchStart={() => { if (!videoLoaded) setVideoLoaded(true); }}
    >
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
        {(videoLoaded || inView) && (
          <iframe
            className="absolute top-1/2 left-1/2 w-[177.77777778vh] h-[56.25vw] min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            src="https://www.youtube.com/embed/Y3t0x_fAPn8?autoplay=1&mute=1&loop=1&playlist=Y3t0x_fAPn8&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=1"
            title="Studio Media Background"
            frameBorder="0"
            allow="autoplay; encrypted-media"
            loading="lazy"
          />
        )}
        <div className="absolute inset-0 z-10 bg-[#0a0a1a]/20"></div>
      </div>

      {/* Overlay gradient (Remplacé par Tailwind) */}
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-br from-[#0a0a1a]/95 via-[#0a0a1a]/60 to-[#0a0a1a]/30"></div>

      {/* Bottom seamless fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 z-10 pointer-events-none bg-gradient-to-b from-transparent to-[#0a0a1a]"></div>

      <div className="relative z-20 w-full container mx-auto px-4 md:px-6">
        <div className="max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
          >
            DONNEZ UNE
            <span className="block bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent pb-2">
              VOIX ET UNE IMAGE
            </span>
            À VOS IDÉES
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button 
              size="lg" 
              onClick={() => scrollToSection('services')}
              className="text-sm md:text-base px-6 py-4 md:px-8 shadow-lg shadow-purple-500/20"
            >
              Découvrir mes services
              <i className="ri-arrow-right-line ml-2 text-lg"></i>
            </Button>
            
            {/* Bouton optimisé : 100% Tailwind pour le hover, Framer Motion pour le clic */}
            <motion.button 
              onClick={() => scrollToSection('devis')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              className="text-sm md:text-base px-6 py-4 rounded-lg font-semibold flex items-center justify-center transition-all duration-300
                         bg-white/5 border border-white/10 text-white
                         md:backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.1)]
                         hover:bg-white/15 hover:border-white/20 hover:shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
            >
              Demander un devis
              <i className="ri-file-list-3-line ml-2 text-lg"></i>
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator (Allégé) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <div className="hidden md:flex w-6 h-10 border-2 border-white/20 rounded-full justify-center bg-white/5 backdrop-blur-sm">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-3 bg-white/60 rounded-full mt-2"
          />
        </div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex md:hidden flex-col items-center"
        >
          <i className="ri-arrow-down-line text-white/60 text-2xl"></i>
        </motion.div>
      </motion.div>
    </section>
  );
}