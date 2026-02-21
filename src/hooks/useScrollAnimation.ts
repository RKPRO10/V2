
import { useInView } from 'react-intersection-observer';
import { Variants } from 'framer-motion';

type AnimationType = 'fadeUp' | 'fadeDown' | 'fadeLeft' | 'fadeRight' | 'scaleUp' | 'blurIn';

const animationVariants: Record<AnimationType, Variants> = {
  fadeUp: {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 },
  },
  fadeDown: {
    hidden: { opacity: 0, y: -60 },
    visible: { opacity: 1, y: 0 },
  },
  fadeLeft: {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0 },
  },
  fadeRight: {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0 },
  },
  scaleUp: {
    hidden: { opacity: 0, scale: 0.85 },
    visible: { opacity: 1, scale: 1 },
  },
  blurIn: {
    hidden: { opacity: 0, filter: 'blur(12px)' },
    visible: { opacity: 1, filter: 'blur(0px)' },
  },
};

interface UseScrollAnimationOptions {
  type?: AnimationType;
  threshold?: number;
  delay?: number;
  duration?: number;
  once?: boolean;
}

export default function useScrollAnimation({
  type = 'fadeUp',
  threshold = 0.15,
  delay = 0,
  duration = 0.7,
  once = true,
}: UseScrollAnimationOptions = {}) {
  const [ref, inView] = useInView({
    threshold,
    triggerOnce: once,
  });

  const variants = animationVariants[type];

  const transition = {
    duration,
    delay,
    ease: [0.25, 0.1, 0.25, 1],
  };

  return { ref, inView, variants, transition };
}

export { animationVariants };
export type { AnimationType };
