import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useMemo } from 'react';

// Note : Pense à remplacer ces URLs par tes vraies images hébergées (idéalement en WebP)
const logos = [
  { name: 'Client 1', url: 'https://static.readdy.ai/image/1d5f3ec07d15a3c1d88718a0526291e6/3c60444e188e4a50d08e0042dea53be7.jpeg' },
  { name: 'Client 2', url: 'https://static.readdy.ai/image/1d5f3ec07d15a3c1d88718a0526291e6/298d981ca5bf688552a1748241feeca9.jpeg' },
  { name: 'Client 3', url: 'https://static.readdy.ai/image/1d5f3ec07d15a3c1d88718a0526291e6/33111bbed4c8da0168805f518a4eaa42.png' },
  { name: 'Client 4', url: 'https://static.readdy.ai/image/1d5f3ec07d15a3c1d88718a0526291e6/6bf9b99489b4b624d6430a37f8264b11.jpeg' },
  { name: 'Client 5', url: 'https://static.readdy.ai/image/1d5f3ec07d15a3c1d88718a0526291e6/fce41689d06b3c521eaac2e44ba7d8d7.png' },
  { name: 'Client 6', url: 'https://static.readdy.ai/image/1d5f3ec07d15a3c1d88718a0526291e6/445af7f4d235d0d28404d0a9e9b1b8d2.webp' },
];

const stats = [
  { number: '50+', label: 'Projets réalisés', icon: 'ri-folder-video-line' },
  { number: '30+', label: 'Clients satisfaits', icon: 'ri-heart-line' },
  { number: '5 ans', label: "D'expérience", icon: 'ri-time-line' },
];

const FALLBACK_SRC =
  'data:image/svg+xml;charset=UTF-8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="100"><rect width="200" height="100" fill="%230a0a1a"/><text x="50%" y="50%" fill="%23ffffff" font-size="14" text-anchor="middle" dominant-baseline="middle">Image not found</text></svg>';

export default function RealisationsSection() {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true, // L'animation ne se joue qu'une fois pour ne pas frustrer l'utilisateur qui remonte la page
  });

  // Astuce : On ne duplique que 2 fois, c'est généralement suffisant pour le trompe-l'œil si l'animation CSS boucle bien, ça allège le DOM.
  const doubleLogos = useMemo(() => [...logos, ...logos], []);

  // Animations standardisées et fluides (GPU Accelerated)
  const statContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const statItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  const handleImgError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    e.currentTarget.src = FALLBACK_SRC;
  };

  return (
    <section ref={ref} className="relative py-12 md:py-20 overflow-hidden">
      <div className="relative z-10">
        {/* Header Section */}
        <div className="container mx-auto px-4 md:px-6 mb-8 md:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-badge mb-6 border border-purple-500/20 bg-purple-500/10">
              <i className="ri-star-smile-line text-purple-400 text-base"></i>
              <span className="text-purple-300 text-xs font-semibold tracking-wide uppercase">
                Collaborations
              </span>
            </div>

            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              ILS ONT{' '}
              <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                TRAVAILLÉ AVEC MOI
              </span>
            </h2>
            <p className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Des marques et créateurs qui m&apos;ont fait confiance pour donner vie à leurs projets.
            </p>
          </motion.div>
        </div>

        {/* Logo Carousel */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative py-6 md:py-10"
        >
          {/* Fades sur les côtés pour adoucir l'entrée/sortie des logos */}
          <div className="absolute left-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-r from-[#0a0a1a] to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-20 md:w-40 bg-gradient-to-l from-[#0a0a1a] to-transparent z-10 pointer-events-none"></div>

          <div className="overflow-x-hidden">
            <div className="logo-scroll-track flex gap-4 md:gap-8 py-4 w-max">
              {doubleLogos.map((logo, index) => (
                <div
                  key={`${logo.name}-${index}`}
                  className="flex-shrink-0 group cursor-pointer"
                >
                  <div className="w-40 h-24 md:w-56 md:h-32 flex items-center justify-center rounded-xl glass-card transition-transform duration-300 group-hover:scale-105 border border-white/5 bg-white/5 hover:bg-white/10">
                    <img
                      src={logo.url}
                      alt={logo.name}
                      onError={handleImgError}
                      loading="lazy"
                      decoding="async"
                      className="max-w-[70%] max-h-[70%] object-contain rounded-lg opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Counters / Stats */}
        <motion.div
          variants={statContainerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="container mx-auto px-4 md:px-6 mt-8 md:mt-12"
        >
          <div className="flex items-center justify-center gap-4 md:gap-8 flex-wrap">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={statItemVariants}
                className="flex items-center gap-4 group glass-stat rounded-2xl px-5 py-4 border border-white/5 bg-white/5 hover:border-purple-500/30 transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <i className={`${stat.icon} text-xl text-purple-400`}></i>
                </div>
                <div className="text-left">
                  <div className="text-2xl font-bold text-white leading-none mb-1">{stat.number}</div>
                  <div className="text-xs md:text-sm text-gray-400 font-medium">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}