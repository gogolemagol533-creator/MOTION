import { useRef, type HTMLAttributes } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motionPresetFrom, type MotionPreset } from './motionPresets';
import { useReducedMotion } from './useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export interface MotionRevealProps extends HTMLAttributes<HTMLDivElement> {
  preset?: MotionPreset;
  delay?: number;
  triggerOnScroll?: boolean;
  once?: boolean;
  threshold?: number;
}

export function MotionReveal({
  children,
  className,
  preset = 'rise',
  delay = 0,
  triggerOnScroll = true,
  once = true,
  threshold = 0.15,
  ...props
}: MotionRevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffectSafe(reduced, elementRef, preset, delay, triggerOnScroll, once, threshold);

  return (
    <div ref={elementRef} className={className} {...props}>
      {children}
    </div>
  );
}

function useEffectSafe(
  reduced: boolean,
  elementRef: React.RefObject<HTMLDivElement | null>,
  preset: MotionPreset,
  delay: number,
  triggerOnScroll: boolean,
  once: boolean,
  threshold: number,
) {
  // Keep the reveal visible by default; only animate after GSAP has initialized.
  if (reduced) return;
  // This helper is intentionally replaced by the hook implementation below.
  useRevealEffect(elementRef, preset, delay, triggerOnScroll, once, threshold);
}

function useRevealEffect(
  elementRef: React.RefObject<HTMLDivElement | null>,
  preset: MotionPreset,
  delay: number,
  triggerOnScroll: boolean,
  once: boolean,
  threshold: number,
) {
  // React hook wrapper keeps animation setup and cleanup scoped to the element lifecycle.
  useRevealLifecycle(elementRef, preset, delay, triggerOnScroll, once, threshold);
}

import { useEffect } from 'react';

function useRevealLifecycle(
  elementRef: React.RefObject<HTMLDivElement | null>,
  preset: MotionPreset,
  delay: number,
  triggerOnScroll: boolean,
  once: boolean,
  threshold: number,
) {
  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;
    const context = gsap.context(() => {
      const vars = motionPresetFrom(preset);
      if (triggerOnScroll) {
        gsap.fromTo(element, vars, {
          opacity: 1, x: 0, y: 0, scale: 1,
          delay,
          duration: vars.duration,
          ease: vars.ease,
          clearProps: 'transform',
          scrollTrigger: {
            trigger: element,
            start: `top ${Math.round((1 - threshold) * 100)}%`,
            toggleActions: once ? 'play none none none' : 'play reverse play reverse',
          },
        });
      } else {
        gsap.fromTo(element, vars, {
          opacity: 1, x: 0, y: 0, scale: 1,
          delay,
          duration: vars.duration,
          ease: vars.ease,
          clearProps: 'transform',
        });
      }
    }, element);
    return () => context.revert();
  }, [elementRef, preset, delay, triggerOnScroll, once, threshold]);
}
