import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Logo from './Logo';

export default function Preloader({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = reduce ? 350 : 1500;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setProgress(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else onDone();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone, reduce]);

  return (
    <motion.div
      exit={{ y: '-100%' }}
      transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-void"
      role="status"
      aria-label="Cargando FullEnergy"
    >
      <div className="dot-grid-volt absolute inset-x-0 top-0 h-40 opacity-30" aria-hidden />
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="[&_span]:pointer-events-none"
      >
        <Logo />
      </motion.div>
      <div
        className="mt-10 h-3 w-64 max-w-[80vw] -skew-x-12 overflow-hidden rounded-sm bg-white/10"
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="energy-grad h-full shadow-[0_0_18px_rgba(255,56,56,0.8)]"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-4 font-display text-xl tracking-[0.3em] text-volt">{progress}%</p>
      <p className="mt-1 text-xs uppercase tracking-[0.35em] text-smoke">Cargando energía…</p>
    </motion.div>
  );
}
