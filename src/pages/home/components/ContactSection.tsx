import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useMemo } from 'react';

const socialLinks = [
  {
    name: 'Instagram',
    icon: 'ri-instagram-line',
    url: '#',
    color: 'hover:text-pink-400'
  },
  {
    name: 'LinkedIn',
    icon: 'ri-linkedin-line',
    url: 'https://www.linkedin.com/in/rubens-kost/',
    color: 'hover:text-blue-400'
  }
];

export default function ContactSection() {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const isMobile = useMemo(() => window.innerWidth <= 768, []);

  const contactItemVariants = useMemo(() => ({
    hidden: { opacity: 0, x: isMobile ? 0 : -30, y: isMobile ? 15 : 0 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: isMobile ? 0.3 : 0.5, ease: [0.25, 0.1, 0.25, 1] },
    },
  }), [isMobile]);

  const contactContainerVariants = useMemo(() => ({
    hidden: {},
    visible: {
      transition: {
        staggerChildren: isMobile ? 0.08 : 0.15,
        delayChildren: isMobile ? 0.1 : 0.3,
      },
    },
  }), [isMobile]);

  return (
    <section id="contact" ref={ref} className="relative py-12 md:py-20">
      <div className="absolute inset-0 bg-transparent"></div>

      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: isMobile ? 15 : 40, filter: isMobile ? 'none' : 'blur(8px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: isMobile ? 0.4 : 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center mb-8 md:mb-12"
        >
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-3 md:mb-4">
            RESTONS EN <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">CONTACT</span>
          </h2>
          <p className="text-sm md:text-base text-gray-300 max-w-2xl mx-auto">
            Prêt à donner vie à votre projet ? Contactez-moi et créons ensemble quelque chose d&apos;extraordinaire
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: isMobile ? 15 : 30 }}
            animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: isMobile ? 0.4 : 0.7, delay: isMobile ? 0.05 : 0.15, ease: [0.25, 0.1, 0.25, 1] }}
            className="glass-panel glass-specular relative rounded-2xl p-5 md:p-8 overflow-hidden"
          >
            {/* Contact Info */}
            <motion.div
              variants={contactContainerVariants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-8 md:mb-10"
            >
              <motion.div
                variants={contactItemVariants}
                whileHover={isMobile ? undefined : { scale: 1.05 }}
                className="flex items-center justify-center md:justify-start glass-stat rounded-xl px-4 py-3 md:px-5 md:py-4"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center mr-3 md:mr-4"
                  style={{
                    background: 'linear-gradient(135deg, rgba(139,92,246,0.5), rgba(59,130,246,0.5))',
                    boxShadow: '0 4px 20px rgba(139,92,246,0.2), inset 0 1px 0 rgba(255,255,255,0.15)',
                    border: '1px solid rgba(255,255,255,0.1)'
                  }}
                >
                  <i className="ri-mail-line text-white text-lg md:text-xl"></i>
                </div>
                <div>
                  <p className="text-gray-500 text-[10px] md:text-xs mb-0.5">Email</p>
                  <a href="mailto:rubens.kost@gmail.com" className="text-white font-semibold text-sm md:text-base hover:text-purple-300 transition-colors cursor-pointer">
                    rubens.kost@gmail.com
                  </a>
                </div>
              </motion.div>

              <motion.div
                variants={contactItemVariants}
                whileHover={isMobile ? undefined : { scale: 1.05 }}
                className="flex items-center justify-center md:justify-start glass-stat rounded-xl px-4 py-3 md:px-5 md:py-4"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center mr-3 md:mr-4"
                  style={{
                    background: 'linear-gradient(135deg, rgba(139,92,246,0.5), rgba(59,130,246,0.5))',
                    boxShadow: '0 4px 20px rgba(139,92,246,0.2), inset 0 1px 0 rgba(255,255,255,0.15)',
                    border: '1px solid rgba(255,255,255,0.1)'
                  }}
                >
                  <i className="ri-phone-line text-white text-lg md:text-xl"></i>
                </div>
                <div>
                  <p className="text-gray-500 text-[10px] md:text-xs mb-0.5">Téléphone</p>
                  <a href="tel:+33608345051" className="text-white font-semibold text-sm md:text-base hover:text-purple-300 transition-colors cursor-pointer whitespace-nowrap" style={{ fontFamily: "'Inter', sans-serif", fontVariantNumeric: 'tabular-nums', letterSpacing: '0.04em' }}>
                    06 08 34 50 51
                  </a>
                </div>
              </motion.div>
            </motion.div>

            {/* Social Media */}
            <motion.div
              initial={{ opacity: 0, y: isMobile ? 10 : 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: isMobile ? 0.3 : 0.6, delay: isMobile ? 0.2 : 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative z-10 text-center"
            >
              <h3 className="text-lg md:text-xl font-bold text-white mb-3 md:mb-4">Suivez-moi</h3>
              <div className="flex justify-center space-x-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={isMobile ? undefined : { scale: 1.15, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-10 h-10 md:w-11 md:h-11 glass-icon rounded-lg flex items-center justify-center text-gray-300 ${social.color} cursor-pointer`}
                  >
                    <i className={`${social.icon} text-lg md:text-xl`}></i>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
