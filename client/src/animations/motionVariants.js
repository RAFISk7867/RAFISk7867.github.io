export const EASE_CINEMATIC = [0.22, 1, 0.36, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.72,
      delay,
      ease: EASE_CINEMATIC,
    },
  }),
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: {
      duration: 0.65,
      delay,
      ease: 'easeOut',
    },
  }),
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};

export const modalOverlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.28 } },
  exit: { opacity: 0, transition: { duration: 0.22 } },
};

export const modalPanelVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 34, rotateX: 8, transformPerspective: 1200 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    rotateX: 0,
    transformPerspective: 1200,
    transition: { duration: 0.44, ease: EASE_CINEMATIC },
  },
  exit: {
    opacity: 0,
    scale: 0.94,
    y: 20,
    rotateX: -4,
    transformPerspective: 1200,
    transition: { duration: 0.24, ease: 'easeIn' },
  },
};
