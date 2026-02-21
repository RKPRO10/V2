import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState, useRef, useEffect, useMemo } from 'react';
import Button from '../../../components/base/Button';
import { AnimatePresence } from 'framer-motion';

const projectTypes = [
  { value: '', label: 'Sélectionnez un type' },
  { value: 'audio', label: 'Production Audio' },
  { value: 'video', label: 'Production Vidéo' },
  { value: 'post-production', label: 'Post-Production' },
  { value: 'autre', label: 'Autre' },
];

export default function DevisSection() {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const isMobile = useMemo(() => window.innerWidth <= 768, []);

  const formFieldVariants = useMemo(() => ({
    hidden: { opacity: 0, y: isMobile ? 10 : 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: isMobile ? 0.3 : 0.5, ease: [0.25, 0.1, 0.25, 1] },
    },
  }), [isMobile]);

  const formContainerVariants = useMemo(() => ({
    hidden: {},
    visible: {
      transition: {
        staggerChildren: isMobile ? 0.05 : 0.1,
        delayChildren: isMobile ? 0.1 : 0.3,
      },
    },
  }), [isMobile]);

  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    telephone: '',
    typeProjet: '',
    description: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectOption = (value: string) => {
    setFormData((prev) => ({ ...prev, typeProjet: value }));
    setDropdownOpen(false);
  };

  const selectedLabel =
    projectTypes.find((t) => t.value === formData.typeProjet)?.label || 'Sélectionnez un type';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.typeProjet) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const payload = new URLSearchParams();
      Object.entries(formData).forEach(([key, value]) => {
        payload.append(key, value);
      });

      const response = await fetch('https://readdy.ai/api/form/d4aphjno4eif2b830p2g', {
        method: 'POST',
        body: payload,
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          nom: '',
          email: '',
          telephone: '',
          typeProjet: '',
          description: '',
        });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="devis" ref={ref} className="relative py-12 md:py-20">
      <div className="absolute inset-0 bg-transparent"></div>

      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: isMobile ? 15 : 40, filter: isMobile ? 'none' : 'blur(8px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: isMobile ? 0.4 : 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center mb-8 md:mb-12"
        >
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-3 md:mb-4">
            DEMANDER UN{' '}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              DEVIS
            </span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: isMobile ? 15 : 30 }}
            animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: isMobile ? 0.4 : 0.7, delay: isMobile ? 0.1 : 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="glass-panel glass-specular relative rounded-2xl p-4 md:p-6 overflow-hidden"
          >
            <motion.form
              id="devis-form"
              data-readdy-form
              onSubmit={handleSubmit}
              variants={formContainerVariants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="relative z-10 space-y-4 md:space-y-5"
            >
              <input type="hidden" name="typeProjet" value={formData.typeProjet} />

              <motion.div variants={formFieldVariants} className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                <div>
                  <label htmlFor="nom" className="block text-white font-semibold mb-1 md:mb-1.5 text-xs md:text-sm">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    id="nom"
                    name="nom"
                    value={formData.nom}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 md:px-4 py-2.5 md:py-3 glass-input rounded-xl text-white text-xs md:text-sm placeholder-gray-500"
                    placeholder="Votre nom et prénom"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-white font-semibold mb-1 md:mb-1.5 text-xs md:text-sm">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 md:px-4 py-2.5 md:py-3 glass-input rounded-xl text-white text-xs md:text-sm placeholder-gray-500"
                    placeholder="votre@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="telephone" className="block text-white font-semibold mb-1 md:mb-1.5 text-xs md:text-sm">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    id="telephone"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleInputChange}
                    className="w-full px-3 md:px-4 py-2.5 md:py-3 glass-input rounded-xl text-white text-xs md:text-sm placeholder-gray-500"
                    placeholder="06 12 34 56 78"
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-1 md:mb-1.5 text-xs md:text-sm">
                    Type de projet *
                  </label>
                  <div className="relative" ref={dropdownRef}>
                    <button
                      type="button"
                      onClick={() => setDropdownOpen((prev) => !prev)}
                      className="w-full px-3 md:px-4 py-2.5 md:py-3 pr-10 glass-input rounded-xl text-xs md:text-sm text-left cursor-pointer flex items-center justify-between transition-all duration-300"
                      style={{
                        color: formData.typeProjet ? '#ffffff' : '#6b7280',
                        borderColor: dropdownOpen ? 'rgba(139, 92, 246, 0.45)' : undefined,
                        boxShadow: dropdownOpen
                          ? '0 0 30px rgba(139, 92, 246, 0.12), 0 0 0 4px rgba(139, 92, 246, 0.06)'
                          : undefined,
                      }}
                    >
                      <span className="truncate">{selectedLabel}</span>
                      <motion.i
                        animate={{ rotate: dropdownOpen ? 180 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="ri-arrow-down-s-line text-gray-400 text-base flex-shrink-0"
                      />
                    </button>

                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.ul
                          initial={{ opacity: 0, y: -6, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -6, scale: 0.97 }}
                          transition={{ duration: 0.2, ease: 'easeOut' }}
                          className="absolute z-50 mt-2 w-full rounded-xl overflow-hidden py-1"
                          style={{
                            background:
                              'linear-gradient(135deg, rgba(20, 20, 45, 0.95) 0%, rgba(15, 15, 35, 0.98) 100%)',
                            backdropFilter: 'blur(40px) saturate(2)',
                            WebkitBackdropFilter: 'blur(40px) saturate(2)',
                            border: '1px solid rgba(255, 255, 255, 0.12)',
                            boxShadow:
                              '0 12px 40px rgba(0, 0, 0, 0.4), 0 4px 12px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                          }}
                        >
                          {projectTypes
                            .filter((t) => t.value !== '')
                            .map((type) => (
                              <li
                                key={type.value}
                                onClick={() => handleSelectOption(type.value)}
                                className="px-4 py-2.5 text-sm cursor-pointer transition-all duration-200 flex items-center gap-2"
                                style={{
                                  color:
                                    formData.typeProjet === type.value ? '#c4b5fd' : '#d1d5db',
                                  background:
                                    formData.typeProjet === type.value
                                      ? 'rgba(139, 92, 246, 0.12)'
                                      : 'transparent',
                                }}
                                onMouseEnter={(e) => {
                                  if (formData.typeProjet !== type.value) {
                                    e.currentTarget.style.background =
                                      'rgba(255, 255, 255, 0.06)';
                                    e.currentTarget.style.color = '#ffffff';
                                  }
                                }}
                                onMouseLeave={(e) => {
                                  if (formData.typeProjet !== type.value) {
                                    e.currentTarget.style.background = 'transparent';
                                    e.currentTarget.style.color = '#d1d5db';
                                  }
                                }}
                              >
                                {formData.typeProjet === type.value && (
                                  <i className="ri-check-line text-purple-400 w-4 h-4 flex items-center justify-center text-xs"></i>
                                )}
                                <span className={formData.typeProjet === type.value ? '' : 'ml-6'}>
                                  {type.label}
                                </span>
                              </li>
                            ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={formFieldVariants}>
                <label
                  htmlFor="description"
                  className="block text-white font-semibold mb-1 md:mb-1.5 text-xs md:text-sm"
                >
                  Description du projet *
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  maxLength={500}
                  rows={4}
                  className="w-full px-3 md:px-4 py-2.5 md:py-3 glass-input rounded-xl text-white text-xs md:text-sm resize-none placeholder-gray-500"
                  placeholder="Décrivez votre projet, vos objectifs, votre vision créative..."
                />
                <div className="text-right text-gray-500 text-xs md:text-sm mt-1">
                  {formData.description.length}/500 caractères
                </div>
              </motion.div>

              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass-card rounded-xl p-3 md:p-4 text-green-400 border-green-500/30 text-xs md:text-sm"
                >
                  <i className="ri-check-circle-line mr-2"></i>
                  Votre demande a été envoyée avec succès !
                </motion.div>
              )}

              {submitStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass-card rounded-xl p-3 md:p-4 text-red-400 border-red-500/30 text-xs md:text-sm"
                >
                  <i className="ri-error-warning-line mr-2"></i>
                  Une erreur s'est produite. Veuillez réessayer ou nous contacter directement.
                </motion.div>
              )}

              <motion.div variants={formFieldVariants} className="flex justify-center md:block md:text-center">
                <Button
                  type="submit"
                  size="lg"
                  className="min-w-36 md:min-w-48 whitespace-nowrap !text-sm md:!text-lg !py-3 md:!py-4"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <i className="ri-loader-4-line animate-spin mr-2"></i>
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      Envoyer ma demande
                      <i className="ri-send-plane-line ml-2"></i>
                    </>
                  )}
                </Button>
              </motion.div>
            </motion.form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
