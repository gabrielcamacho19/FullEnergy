import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { GALLERY } from '../data/content';

export default function Facilities() {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const scrollBy = (dir: 1 | -1) => {
    trackRef.current?.scrollBy({ left: dir * 420, behavior: reduce ? 'auto' : 'smooth' });
  };

  const step = useCallback(
    (dir: 1 | -1) =>
      setLightbox((cur) => (cur === null ? cur : (cur + dir + GALLERY.length) % GALLERY.length)),
    [],
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightbox, step]);

  return (
    <section
      id="galeria"
      className="relative scroll-mt-20 overflow-hidden bg-void py-24 sm:py-32"
      aria-label="Galería de instalaciones"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Instalaciones"
            title={
              <>
                Así se ve
                <br />
                <span className="text-volt">tu energía</span>
              </>
            }
            description="Desliza y haz clic en cualquier foto para verla en grande. Zona de peso libre, máquinas, funcional y mucho neón."
          />
          <Reveal delay={0.15}>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                aria-label="Ver fotos anteriores"
                className="grid h-12 w-12 place-items-center border border-white/20 text-bone transition-all hover:border-volt hover:bg-volt hover:text-void"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                aria-label="Ver fotos siguientes"
                className="grid h-12 w-12 place-items-center border border-white/20 text-bone transition-all hover:border-volt hover:bg-volt hover:text-void"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal className="mt-12">
        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 [scrollbar-width:thin] sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
          aria-label="Carrusel horizontal de fotos del gimnasio"
        >
          {GALLERY.map((img, i) => (
            <button
              key={img.src + i}
              type="button"
              onClick={() => setLightbox(i)}
              className="group relative h-[320px] w-[78vw] max-w-[420px] shrink-0 snap-start overflow-hidden border border-white/10 text-left sm:h-[380px]"
            >
              <span className="sr-only">Ampliar foto: {img.alt}. </span>
              <img
                src={img.src}
                alt=""
                aria-hidden
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <span
                className="absolute inset-0 bg-gradient-to-t from-void/90 via-transparent to-void/10 opacity-80 transition-opacity group-hover:opacity-100"
                aria-hidden
              />
              <span className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <span>
                  <span className="block font-condensed text-[0.65rem] font-bold uppercase tracking-[0.3em] text-flame">
                    0{i + 1}
                  </span>
                  <span className="font-display text-2xl uppercase text-bone">{img.label}</span>
                </span>
                <span
                  className="grid h-10 w-10 place-items-center border border-bone/40 text-bone transition-all group-hover:border-volt group-hover:bg-volt group-hover:text-void"
                  aria-hidden
                >
                  <Expand className="h-5 w-5" />
                </span>
              </span>
            </button>
          ))}
        </div>
      </Reveal>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[130] flex flex-col items-center justify-center bg-void/95 p-4 backdrop-blur-md sm:p-10"
            role="dialog"
            aria-modal="true"
            aria-label={`Foto ampliada: ${GALLERY[lightbox].alt}`}
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Cerrar vista ampliada"
              className="absolute right-4 top-4 grid h-12 w-12 place-items-center border border-white/25 text-bone transition-colors hover:border-volt hover:bg-volt hover:text-void sm:right-8 sm:top-8"
            >
              <X className="h-6 w-6" />
            </button>
            <motion.figure
              key={lightbox}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 160, damping: 20 }}
              className="max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={GALLERY[lightbox].src}
                alt={GALLERY[lightbox].alt}
                className="max-h-[76vh] w-auto max-w-full border border-white/15 object-contain shadow-[0_30px_90px_rgba(0,0,0,0.7)]"
              />
              <figcaption className="mt-4 flex items-center justify-between gap-4">
                <span className="font-condensed text-sm font-semibold uppercase tracking-widest text-bone/90">
                  {GALLERY[lightbox].label} · {lightbox + 1}/{GALLERY.length}
                </span>
                <span className="text-sm text-smoke">{GALLERY[lightbox].alt}</span>
              </figcaption>
            </motion.figure>
            <div className="absolute bottom-5 flex gap-3 sm:bottom-8" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Foto anterior"
                className="grid h-12 w-12 place-items-center border border-white/25 text-bone transition-colors hover:border-volt hover:bg-volt hover:text-void"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Foto siguiente"
                className="grid h-12 w-12 place-items-center border border-white/25 text-bone transition-colors hover:border-volt hover:bg-volt hover:text-void"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
