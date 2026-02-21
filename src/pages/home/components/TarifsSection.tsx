
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useMemo } from 'react';
import Button from '../../../components/base/Button';

const plans = [
  {
    name: 'Essentiel',
    description: 'Parfait pour les petits projets et les créateurs indépendants',
    features: [
      'Enregistrement audio (2h)',
      'Mixage basique',
      'Livraison 48h',
      '2 révisions incluses',
      'Formats MP3/WAV'
    ],
    color: 'from-gray-400 to-gray-500',
    popular: false,
    buttonVariant: 'secondary' as const
  },
  {
    name: 'Professionnel',
    description: 'Solution complète pour les entreprises et projets ambitieux',
    features: [
      'Production audio/vidéo complète',
      'Mixage et mastering pro',
      'Design sonore avancé',
      'Révisions illimitées',
      'Livraison express 24h',
      'Formats haute qualité',
      'Support prioritaire'
    ],
    color: 'from-purple-400 to-blue-400',
    popular: true,
    buttonVariant: 'primary' as const
  },
  {
    name: 'Premium',
    description: "Excellence créative pour les projets d'exception",
    features: [
      'Production sur mesure',
      'Équipe dédiée',
      'Tournage multi-caméras',
      'Post-production avancée',
      'Motion design inclus',
      'Livraison premium',
      'Accompagnement complet',
      'Droits commerciaux'
    ],
    color: 'from-orange-400 to-red-400',
    popular: false,
    buttonVariant: 'secondary' as const
  }
];

export default function TarifsSection() {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const isMobile = useMemo(() => window.innerWidth <= 768, []);

  const containerVariants = useMemo(() => ({
    hidden: {},
    visible: {
      transition: {
        staggerChildren: isMobile ? 0.1 : 0.2,
        delayChildren: isMobile ? 0.1 : 0.25,
      },
    },
  }), [isMobile]);

  const cardVariants = useMemo(() => ({
    hidden: { opacity: 0, y: isMobile ? 20 : 0, x: isMobile ? 0 : -40 },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: { duration: isMobile ? 0.35 : 0.65, ease: [0.25, 0.1, 0.25, 1] },
    },
  }), [isMobile]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="tarifs" ref={ref} className="relative py-12 md:py-20">
      <div className="absolute inset-0 bg-transparent"></div>

      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: isMobile ? 20 : 40, filter: isMobile ? 'none' : 'blur(8px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: isMobile ? 0.4 : 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center mb-8 md:mb-12"
        >
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-3 md:mb-4">
            LES{' '}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              FORFAITS
            </span>
          </h2>
          <p className="text-sm md:text-base text-gray-300 max-w-2xl mx-auto">
            Des solutions adaptées à tous vos besoins créatifs. Demandez un devis
            personnalisé pour votre projet
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-5xl mx-auto items-stretch"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={cardVariants}
              className="relative group h-full cursor-pointer"
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                  <span className="glass-btn text-white px-4 md:px-5 py-1 md:py-1.5 rounded-full text-[10px] md:text-xs font-semibold whitespace-nowrap">
                    Le plus populaire
                  </span>
                </div>
              )}

              <div
                className={`relative h-full glass-panel glass-specular rounded-2xl p-5 md:p-6 flex flex-col overflow-hidden ${
                  plan.popular ? 'border-purple-500/25' : ''
                }`}
              >
                <div
                  className={`absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r ${plan.color} opacity-50 group-hover:opacity-100 transition-opacity duration-500`}
                ></div>
                {!isMobile && (
                  <div
                    className={`absolute -top-16 -right-16 w-40 h-40 bg-gradient-to-bl ${plan.color} opacity-[0.03] group-hover:opacity-[0.08] rounded-full blur-3xl transition-opacity duration-700`}
                  ></div>
                )}

                <div className="relative z-10 flex flex-col h-full">
                  <div className="text-center mb-4 md:mb-6">
                    <h3 className="text-lg md:text-xl font-bold text-white mb-1.5 md:mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-xs md:text-sm text-gray-400 mb-3 md:mb-4">{plan.description}</p>
                    <div className="mb-3 md:mb-4">
                      <span className="text-base md:text-lg font-semibold text-white">
                        Tarif sur devis
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-2 md:space-y-3 mb-4 md:mb-6 flex-grow">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-xs md:text-sm text-gray-300">
                        <i className="ri-check-line text-green-400 mr-2 text-sm md:text-base"></i>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={plan.buttonVariant}
                    size="lg"
                    className="w-full mt-auto whitespace-nowrap !text-sm md:!text-lg !py-3 md:!py-4"
                    onClick={() => scrollToSection('devis')}
                  >
                    Demander un devis
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: isMobile ? 0.4 : 0.9, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center mt-6 md:mt-8"
        >
          <p className="text-xs md:text-sm text-gray-400">
            Chaque projet est unique. Contactez-moi pour obtenir un devis adapté à
            vos besoins spécifiques
          </p>
        </motion.div>
      </div>
    </section>
  );
}
