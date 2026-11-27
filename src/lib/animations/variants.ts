import type { Transition, Variants } from "motion/react";

export const MOTION_EASING = [0.22, 1, 0.36, 1] as const;

export const MOTION_DURATION = {
  fast: 0.18,
  normal: 0.35,
  slow: 0.48,
} as const;

export const MOTION_TRANSITION: Transition = {
  duration: MOTION_DURATION.normal,
  ease: MOTION_EASING,
};

export const REVEAL_TRANSITION: Transition = {
  duration: MOTION_DURATION.slow,
  ease: MOTION_EASING,
};

export const NAV_INDICATOR_TRANSITION: Transition = {
  duration: 0.24,
  ease: MOTION_EASING,
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.2,
} as const;

export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: MOTION_TRANSITION,
  },
};

export function createFadeSlideUpVariants(options?: {
  distance?: number;
  duration?: number;
  delay?: number;
}): Variants {
  const distance = options?.distance ?? 14;
  const duration = options?.duration ?? MOTION_DURATION.slow;
  const delay = options?.delay ?? 0;

  return {
    hidden: {
      opacity: 0,
      y: distance,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration,
        delay,
        ease: MOTION_EASING,
      },
    },
  };
}

export const fadeSlideUpVariants: Variants = createFadeSlideUpVariants();

export function createHeroEntranceVariants(options?: {
  delay?: number;
  distance?: number;
  duration?: number;
}): Variants {
  return createFadeSlideUpVariants({
    distance: options?.distance ?? 12,
    duration: options?.duration ?? MOTION_DURATION.slow,
    delay: options?.delay ?? 0,
  });
}

export const heroCtaContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.3,
    },
  },
};

export const heroCtaItemVariants: Variants = createFadeSlideUpVariants({
  distance: 10,
  duration: MOTION_DURATION.normal,
});

export const heroVisualVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
    scale: 0.985,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      delay: 0.16,
      ease: MOTION_EASING,
    },
  },
};

export function createStaggerContainerVariants(options?: {
  staggerChildren?: number;
  delayChildren?: number;
}): Variants {
  const staggerChildren = options?.staggerChildren ?? 0.07;
  const delayChildren = options?.delayChildren ?? 0.04;

  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  };
}

export const staggerContainerVariants: Variants = createStaggerContainerVariants();

export const staggerItemVariants: Variants = createFadeSlideUpVariants({
  distance: 10,
  duration: MOTION_DURATION.normal,
});

export const headerEntranceVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -8,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION.normal,
      ease: MOTION_EASING,
    },
  },
};

export const mobileMenuBackdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.2, ease: MOTION_EASING },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.16, ease: MOTION_EASING },
  },
};

export const mobileMenuPanelVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -10,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.24,
      ease: MOTION_EASING,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: {
      duration: 0.18,
      ease: MOTION_EASING,
    },
  },
};

export const mobileNavListVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.04,
    },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.12 },
  },
};

export const mobileNavItemVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -8,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.22,
      ease: MOTION_EASING,
    },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.1 },
  },
};

export const popoverVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 4,
    scale: 0.98,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.18,
      ease: MOTION_EASING,
    },
  },
  exit: {
    opacity: 0,
    y: 2,
    scale: 0.98,
    transition: {
      duration: 0.14,
      ease: MOTION_EASING,
    },
  },
};

export const subtleHoverInteraction = {
  whileHover: {
    y: -2,
    transition: {
      duration: MOTION_DURATION.fast,
      ease: MOTION_EASING,
    },
  },
  whileTap: {
    scale: 0.99,
    transition: {
      duration: 0.1,
      ease: MOTION_EASING,
    },
  },
} as const;

export const subtleButtonInteraction = {
  whileHover: {
    y: -1,
    transition: {
      duration: 0.15,
      ease: MOTION_EASING,
    },
  },
  whileTap: {
    scale: 0.98,
    transition: {
      duration: 0.1,
      ease: MOTION_EASING,
    },
  },
} as const;

export const reducedMotionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.01 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.01 },
  },
};
