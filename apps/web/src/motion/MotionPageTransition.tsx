import { useEffect, useRef, type HTMLAttributes } from 'react';
import { gsap } from 'gsap';
import { useReducedMotion } from './useReducedMotion';

export function MotionPageTransition({ children, className, ...props }: HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || reduced) return;
    const tween = gsap.fromTo(element, { opacity: 0, y: 10 }, {
      opacity: 1,
      y: 0,
      duration: 0.36,
      ease: 'power2.out',
      clearProps: 'transform',
    });
    return () => {
      tween.kill();
    };
  }, [reduced]);

  return <div ref={ref} className={className} {...props}>{children}</div>;
}
