import type { TweenVars } from 'gsap';

export type MotionPreset = 'fade' | 'rise' | 'scale' | 'slide';

export const motionTokens = {
  duration: { instant: 0.12, fast: 0.22, standard: 0.48, slow: 0.72, cinematic: 1.1 },
  ease: { standard: 'power2.out', enter: 'power3.out', cinematic: 'power4.out' },
  stagger: { tight: 0.045, standard: 0.08, spacious: 0.12 },
} as const;

export const motionPresetFrom = (preset: MotionPreset): TweenVars => {
  switch (preset) {
    case 'rise':
      return { opacity: 0, y: 28, duration: motionTokens.duration.standard, ease: motionTokens.ease.enter };
    case 'scale':
      return { opacity: 0, scale: 0.96, duration: motionTokens.duration.standard, ease: motionTokens.ease.enter };
    case 'slide':
      return { opacity: 0, x: 24, duration: motionTokens.duration.standard, ease: motionTokens.ease.enter };
    case 'fade':
    default:
      return { opacity: 0, duration: motionTokens.duration.fast, ease: motionTokens.ease.standard };
  }
};

export const motionReduced = (reduced: boolean) => reduced
  ? { duration: 0, delay: 0, stagger: 0 }
  : { duration: motionTokens.duration.standard, delay: 0, stagger: motionTokens.stagger.standard };
