import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { Clock3 } from 'lucide-react';
import { useRef, type MouseEvent } from 'react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { SERVICES } from '../data/content';

type Service = (typeof SERVICES)[number];

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 220, damping: 18 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-9, 9]), { stiffness: 220, damping: 18 });

  const play = () => {
    videoRef.current?.play().catch(() => {});
  };
  const pause = () => {
    const v = videoRef.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
  };

  const onMove = (e: MouseEvent) => {
    if (reduce || !cardRef.current || !window.matchMedia('(pointer: fine)').matches) return;
    const r = cardRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
    pause();
  };

  return (
    <Reveal delay={(index % 3) * 0.08} className={index === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}>
      <motion.article
        ref={cardRef}
        onMouseMove={onMove}
        onMouseEnter={play}
        onMouseLeave={onLeave}
        onFocus={play}
        onBlur={pause}
        style={reduce ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        tabIndex={0}
        aria-label={`${service.title}: ${service.desc}`}
        className="group relative h-[380px] overflow-hidden border border-white/10 bg-graphite outline-none transition-shadow duration-300 hover:shadow-[0_24px_60px_rgba(255,56,56,0.18)] focus-visible:shadow-[0_0_0_3px_#FF3838]"
      >
        <img
          src={service.poster}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          aria-hidden
        />
        <video
          ref={videoRef}
          src={service.video}
          poster={service.poster}
          muted
          loop
          playsInline
          preload="metadata"
          tabIndex={-1}
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/35 to-transparent" aria-hidden />

        <span
          className="clip-tag absolute left-4 top-4 -rotate-2 bg-volt px-3 py-1 font-condensed text-[0.65rem] font-bold uppercase tracking-widest text-void"
          style={{ transform: 'translateZ(30px)' }}
        >
          {service.tag}
        </span>

        <div className="absolute inset-x-0 bottom-0 p-6" style={{ transform: 'translateZ(36px)' }}>
          <h3 className="font-display text-4xl uppercase leading-[0.95] text-bone transition-colors duration-300 group-hover:text-volt">
            {service.title}
          </h3>
          <p className="mt-2 max-h-0 overflow-hidden text-sm leading-relaxed text-bone/85 opacity-0 transition-all duration-500 group-hover:max-h-28 group-hover:opacity-100 group-focus-within:max-h-28 group-focus-within:opacity-100">
            {service.desc}
          </p>
          <p className="mt-3 flex items-center gap-2 font-condensed text-xs font-semibold uppercase tracking-widest text-smoke">
            <Clock3 className="h-3.5 w-3.5 text-volt" aria-hidden /> {service.meta}
          </p>
        </div>
      </motion.article>
    </Reveal>
  );
}

export default function Services() {
  return (
    <section
      id="servicios"
      className="relative scroll-mt-20 overflow-hidden bg-graphite py-24 sm:py-32"
      aria-label="Servicios y clases"
    >
      <span
        className="text-outline pointer-events-none absolute right-0 top-8 select-none font-display text-[7rem] leading-none opacity-40 lg:text-[10rem]"
        aria-hidden
      >
        TRAINING
      </span>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Servicios y clases"
            title={
              <>
                Entrena como
                <br />
                <span className="text-energy-grad">quieras, con quien quieras</span>
              </>
            }
            description="Pasa el cursor sobre cada tarjeta: así se siente entrenar aquí. Todos los servicios incluyen acompañamiento de entrenador en piso."
          />
          <Reveal delay={0.15}>
            <p className="hidden font-condensed text-sm uppercase tracking-[0.25em] text-smoke lg:block">
              Pasa el cursor <span aria-hidden>→</span>
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" style={{ perspective: 1200 }}>
          {SERVICES.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
