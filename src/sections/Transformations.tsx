import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ChevronsLeftRight, Quote, Star } from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { IMAGES, TESTIMONIALS } from '../data/content';

/* ── Slider antes / después con arrastre ─────────────────────────────── */
function BeforeAfter() {
  const reduce = useReducedMotion();
  const boxRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const [pos, setPos] = useState(55);

  const setFromClientX = useCallback((clientX: number) => {
    const box = boxRef.current;
    if (!box) return;
    const r = box.getBoundingClientRect();
    setPos(Math.min(96, Math.max(4, ((clientX - r.left) / r.width) * 100)));
  }, []);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    setFromClientX(e.clientX);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) setFromClientX(e.clientX);
  };
  const stop = () => {
    dragging.current = false;
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPos((p) => Math.max(4, p - 4));
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPos((p) => Math.min(96, p + 4));
    }
  };

  return (
    <div>
      <div
        ref={boxRef}
        data-cursor
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stop}
        onPointerCancel={stop}
        className="relative aspect-[4/5] w-full touch-none select-none overflow-hidden border border-white/15"
        role="slider"
        tabIndex={0}
        aria-label="Comparador antes y después. Usa las flechas del teclado o arrastra para comparar."
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        aria-valuetext={`${Math.round(pos)}% de la imagen del después visible`}
        onKeyDown={onKey}
      >
        {/* DESPUÉS (base, a color) */}
        <img
          src={IMAGES.transformation}
          alt="Después: miembro entrenando con barra en FullEnergy"
          loading="lazy"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover saturate-[1.3] contrast-110"
        />
        {/* ANTES (recortado, apagado) */}
        <img
          src={IMAGES.transformation}
          alt=""
          aria-hidden
          loading="lazy"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover brightness-[0.62] contrast-[0.85] grayscale"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        />
        <span className="clip-tag absolute left-4 top-4 bg-void/80 px-3 py-1 font-condensed text-xs font-bold uppercase tracking-widest text-bone backdrop-blur">
          Antes
        </span>
        <span className="clip-tag absolute right-4 top-4 bg-volt px-3 py-1 font-condensed text-xs font-bold uppercase tracking-widest text-void">
          Después
        </span>

        {/* Manija */}
        <span
          className="absolute inset-y-0 w-[3px] bg-volt shadow-[0_0_18px_rgba(255,56,56,0.9)]"
          style={{ left: `${pos}%` }}
          aria-hidden
        >
          <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-volt text-void shadow-[0_0_24px_rgba(255,56,56,0.6)]">
            <ChevronsLeftRight className="h-6 w-6" />
          </span>
        </span>
      </div>
      <p className="mt-3 flex items-center justify-between text-xs uppercase tracking-widest text-smoke">
        <span>Foto ilustrativa · Arrastra para comparar</span>
        <span className="font-condensed font-bold text-volt">−9 kg · 4 meses</span>
      </p>
      {reduce && (
        <p className="mt-1 text-xs text-smoke">
          Movimiento reducido: usa las flechas del teclado sobre la imagen.
        </p>
      )}
    </div>
  );
}

/* ── Carrusel de testimonios ─────────────────────────────────────────── */
function Testimonials() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i + dir + TESTIMONIALS.length) % TESTIMONIALS.length),
    [],
  );

  useEffect(() => {
    if (reduce || paused) return;
    const id = setInterval(() => go(1), 5500);
    return () => clearInterval(id);
  }, [reduce, paused, go]);

  const t = TESTIMONIALS[index];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-label="Testimonios de miembros"
    >
      <Quote className="h-10 w-10 fill-flame text-flame" aria-hidden />
      <div className="relative mt-5 min-h-[210px] sm:min-h-[190px]">
        <AnimatePresence mode="wait">
          <motion.blockquote
            key={index}
            initial={{ opacity: 0, x: reduce ? 0 : 48 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: reduce ? 0 : -48 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex gap-1" role="img" aria-label={`${t.stars} de 5 estrellas`}>
              {Array.from({ length: t.stars }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-volt text-volt" aria-hidden />
              ))}
            </div>
            <p className="mt-4 text-xl leading-relaxed text-bone sm:text-2xl">“{t.text}”</p>
            <footer className="mt-5">
              <p className="font-display text-2xl uppercase tracking-wide text-volt">{t.name}</p>
              <p className="font-condensed text-sm uppercase tracking-widest text-smoke">{t.role}</p>
            </footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div className="flex gap-2" role="tablist" aria-label="Elegir testimonio">
          {TESTIMONIALS.map((item, i) => (
            <button
              key={item.name}
              type="button"
              role="tab"
              aria-selected={index === i}
              aria-label={`Ver testimonio de ${item.name}`}
              onClick={() => setIndex(i)}
              className={`h-2.5 -skew-x-12 transition-all duration-300 ${index === i ? 'w-10 bg-volt' : 'w-5 bg-white/25 hover:bg-white/50'}`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Testimonio anterior"
            className="grid h-11 w-11 place-items-center border border-white/20 text-bone transition-colors hover:border-volt hover:bg-volt hover:text-void"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Testimonio siguiente"
            className="grid h-11 w-11 place-items-center border border-white/20 text-bone transition-colors hover:border-volt hover:bg-volt hover:text-void"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Transformations() {
  return (
    <section
      id="transformaciones"
      className="relative scroll-mt-20 overflow-hidden bg-graphite py-24 sm:py-32"
      aria-label="Transformaciones y testimonios"
    >
      <span
        className="text-outline pointer-events-none absolute bottom-6 left-0 select-none font-display text-[6.5rem] leading-none opacity-40 lg:text-[9rem]"
        aria-hidden
      >
        RESULTADOS
      </span>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Transformaciones reales"
          title={
            <>
              El antes y después
              <br />
              <span className="text-energy-grad">se construye acompañado</span>
            </>
          }
          description="Arrastra el comparador y escucha a quienes ya viven el proceso: valoración, plan y entrenador a tu lado, semana tras semana."
        />
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="mx-auto w-full max-w-md lg:mx-0">
            <BeforeAfter />
          </Reveal>
          <Reveal delay={0.12}>
            <Testimonials />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
