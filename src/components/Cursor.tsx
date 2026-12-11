import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

/** Cursor personalizado (solo pointer:fine, sin reduced-motion). Punto + anillo con resorte. */
export default function Cursor() {
  const reduce = useReducedMotion();
  const [enabled] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches,
  );
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 260, damping: 22, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 260, damping: 22, mass: 0.5 });

  useEffect(() => {
    if (!enabled || reduce) return;
    document.body.classList.add('custom-cursor-active');
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target as HTMLElement | null;
      setHovering(!!t?.closest('a, button, input, textarea, select, [data-cursor]'));
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);
    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
    };
  }, [enabled, reduce, x, y]);

  if (!enabled || reduce) return null;

  return (
    <>
      <motion.div
        aria-hidden
        style={{ x, y }}
        className="pointer-events-none fixed left-0 top-0 z-[120] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-volt"
      />
      <motion.div
        aria-hidden
        style={{ x: ringX, y: ringY }}
        animate={{ scale: pressed ? 0.7 : hovering ? 1.9 : 1, opacity: 0.9 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="pointer-events-none fixed left-0 top-0 z-[119] h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-volt/70"
      />
    </>
  );
}
