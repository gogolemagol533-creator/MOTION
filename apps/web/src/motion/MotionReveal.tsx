import { useEffect, useRef, type HTMLAttributes } from 'react';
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

  useEffect(() => {
    const element = elementRef.current;
    if (!element || reduced) return;

    const context = gsap.context(() => {
      const vars = motionPresetFrom(preset);
      const target = {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        delay,
        duration: vars.duration,
        ease: vars.ease,
        clearProps: 'transform',
      };

      if (triggerOnScroll) {
        gsap.fromTo(element, vars, {
          ...target,
          scrollTrigger: {
            trigger: element,
            start: `top ${Math.round((1 - threshold) * 100)}%`,
            toggleActions: once ? 'play none none none' : 'play reverse play reverse',
          },
        });
      } else {
        gsap.fromTo(element, vars, target);
      }
    }, element);

    return () => context.revert();
  }, [reduced, preset, delay, triggerOnScroll, once, threshold]);

  return (
    <div ref={elementRef} className={className} {...props}>
      {children}
    </div>
  );
}
