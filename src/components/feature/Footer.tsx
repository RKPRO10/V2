
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const columnVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
    },
  };

  return (
    <footer ref={ref} className="glass-footer relative text-white py-8 md:py-12">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          variants={columnVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8 mb-6 md:mb-8"
        >
          {/* Logo & Description */}
          <motion.div variants={itemVariants} className="md:col-span-2">
            <div className="mb-4 md:mb-6">
              <img 
                src="https://static.readdy.ai/image/1d5f3ec07d15a3c1d88718a0526291e6/97311079592493efaa78f79de55570e7.png" 
                alt="Studio Média Logo" 
                className="h-10 md:h-12 w-auto"
              />
            </div>
            <div className="flex space-x-3 md:space-x-4">
              {[
                { icon: 'ri-instagram-line', url: '#' },
                { icon: 'ri-linkedin-line', url: 'https://www.linkedin.com/in/rubens-kost/' }
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -2 }}
                  className="w-9 h-9 md:w-10 md:h-10 glass-icon rounded-full flex items-center justify-center text-gray-400 hover:text-purple-400 cursor-pointer"
                >
                  <i className={`${social.icon} text-base md:text-lg`}></i>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div variants={itemVariants}>
            <h4 className="text-base md:text-lg font-semibold mb-3 md:mb-4">Navigation</h4>
            <ul className="space-y-1.5 md:space-y-2">
              {[
                { name: 'Accueil', id: 'accueil' },
                { name: 'Services', id: 'services' },
                { name: 'Tarifs', id: 'tarifs' },
                { name: 'Devis', id: 'devis' },
                { name: 'Contact', id: 'contact' }
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className="text-sm md:text-base text-gray-400 hover:text-purple-400 transition-colors duration-300 cursor-pointer"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={itemVariants}>
            <h4 className="text-base md:text-lg font-semibold mb-3 md:mb-4">Contact</h4>
            <ul className="space-y-1.5 md:space-y-2 text-sm md:text-base text-gray-400">
              <li className="flex items-center">
                <i className="ri-mail-line mr-2"></i>
                rubens.kost@gmail.com
              </li>
              <li className="flex items-center">
                <i className="ri-phone-line mr-2"></i>
                <span style={{ fontFamily: "'Inter', sans-serif", fontVariantNumeric: 'tabular-nums', letterSpacing: '0.04em' }}>06 08 34 50 51</span>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="border-t border-white/[0.06] pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-gray-500 text-xs md:text-sm mb-3 md:mb-0">
            © {currentYear}&nbsp;RK Production. Tous droits réservés.
          </p>
          <div className="flex items-center space-x-4 md:space-x-6">
            <a href="#" className="text-gray-500 hover:text-purple-400 transition-colors text-xs md:text-sm cursor-pointer">
              Mentions légales
            </a>
            <a href="#" className="text-gray-500 hover:text-purple-400 transition-colors text-xs md:text-sm cursor-pointer">
              Politique de confidentialité
            </a>
            <a href="https://readdy.ai/?ref=logo" target="_blank" rel="nofollow noopener noreferrer" className="text-gray-500 hover:text-purple-400 transition-colors text-xs md:text-sm cursor-pointer">
              Powered by Readdy
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
