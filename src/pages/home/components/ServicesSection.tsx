
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useMemo } from 'react';

const services = [
  {
    icon: 'ri-mic-line',
    title: 'Production Audio',
    description: 'Enregistrement, mixage et mastering professionnel. Podcasts, musique, voix-off et design sonore.',
    features: ['Studio d\'enregistrement', 'Mixage professionnel', 'Mastering audio', 'Design sonore'],
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: 'ri-home-wifi-line',
    title: 'Podcast à Domicile',
    description: 'Service de production de podcast directement chez vous. Équipement professionnel mobile et expertise technique.',
    features: ['Déplacement à domicile', 'Équipement portable pro', 'Enregistrement multi-invités', 'Post-production incluse'],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: 'ri-video-line',
    title: 'Production Vidéo',
    description: 'Création vidéo complète, du tournage au montage. Clips, publicités, documentaires et contenus web.',
    features: ['Tournage professionnel', 'Montage créatif', 'Étalonnage couleur', 'Motion design'],
    color: 'from-red-500 to-rose-500'
  }
];

export default function ServicesSection() {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const isMobile = useMemo(() => window.innerWidth <= 768, []);

  const containerVariants = useMemo(() => ({
    hidden: {},
    visible: {
      transition: {
        staggerChildren: isMobile ? 0.08 : 0.18,
        delayChildren: isMobile ? 0.1 : 0.3,
      },
    },
  }), [isMobile]);

  const cardVariants = useMemo(() => ({
    hidden: { opacity: 0, y: isMobile ? 20 : 50, scale: isMobile ? 1 : 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: isMobile ? 0.4 : 0.6, ease: [0.25, 0.1, 0.25, 1] },
    },
  }), [isMobile]);

  return (
    <section id="services" ref={ref} className="relative py-12 md:py-20">
      <div className="absolute inset-0 bg-transparent"></div>

      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: isMobile ? 20 : 40, filter: isMobile ? 'none' : 'blur(8px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: isMobile ? 0.4 : 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center mb-8 md:mb-12"
        >
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-3 md:mb-4">
            LES <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">SERVICES</span>
          </h2>
          <p className="text-sm md:text-base text-gray-300 max-w-2xl mx-auto">
            Des solutions créatives complètes pour donner vie à vos projets audio et vidéo
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 py-4 md:py-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              whileHover={isMobile ? undefined : { y: -8, scale: 1.02 }}
              className="group relative"
            >
              <div className="glass-card glass-specular relative rounded-2xl p-5 md:p-6 h-full overflow-hidden">
                <div className={`absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r ${service.color} opacity-40 group-hover:opacity-80 transition-opacity duration-500`}></div>
                {!isMobile && (
                  <div className={`absolute -top-12 -right-12 w-32 h-32 bg-gradient-to-bl ${service.color} opacity-[0.04] group-hover:opacity-[0.1] rounded-full blur-2xl transition-opacity duration-700`}></div>
                )}

                <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-r ${service.color} flex items-center justify-center mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-500`}
                  style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.2)' }}
                >
                  <i className={`${service.icon} text-lg md:text-xl text-white`}></i>
                </div>
                
                <h3 className="text-lg md:text-xl font-bold text-white mb-2 md:mb-3 group-hover:text-purple-300 transition-colors duration-400">
                  {service.title}
                </h3>
                
                <p className="text-xs md:text-sm text-gray-400 mb-3 md:mb-4 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-1 md:space-y-1.5">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-xs md:text-sm text-gray-400">
                      <i className="ri-check-line text-purple-400 mr-2"></i>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
