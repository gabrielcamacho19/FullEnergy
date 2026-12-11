import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ChevronDown, MessageCircle, Play, Zap } from 'lucide-react';
import { useRef, type MouseEvent } from 'react';
import Counter from '../components/Counter';
import EquipmentArt from '../components/EquipmentArt';
import Magnetic from '../components/Magnetic';
import { COUNTERS, IMAGES, VIDEOS, whatsappLink } from '../data/content';

function Letters({
  text,
  active,
  delay = 0,
  className = '',
}: {
  text: string;
  active: boolean;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <span className={className}>{text}</span>;
  return (
    <span className={className} aria-label={text} role="text">
      {text.split('').map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden
          initial={{ y: '110%', rotate: 6 }}
          animate={active ? { y: '0%', rotate: 0 } : {}}
          transition={{ delay: delay + i * 0.045, type: 'spring', stiffness: 210, damping: 22 }}
          className="inline-block will-change-transform"
        >
          {ch === ' ' ? ' ' : ch}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero({ active }: { active: boolean }) {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 60, damping: 18 });
  const py = useSpring(my, { stiffness: 60, damping: 18 });
  const bgX = useTransform(px, (v) => v * -18);
  const bgY = useTransform(py, (v) => v * -12);
  const fgX = useTransform(px, (v) => v * 26);
  const fgY = useTransform(py, (v) => v * 18);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const onMouse = (e: MouseEvent) => {
    if (reduce) return;
    mx.set(e.clientX / window.innerWidth - 0.5);
    my.set(e.clientY / window.innerHeight - 0.5);
  };

  return (
    <section
      id="inicio"
      ref={sectionRef}
      onMouseMove={onMouse}
      className="relative flex min-h-svh flex-col overflow-hidden bg-void"
      aria-label="FullEnergy — entrenamiento acompañado"
    >
      {/* Video de fondo */}
      <motion.div style={{ x: bgX, y: bgY }} className="absolute -inset-6" aria-hidden>
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={IMAGES.heroPoster}
          aria-hidden
          tabIndex={-1}
        >
          <source src={VIDEOS.hero} type="video/mp4" />
        </video>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-void/80 via-void/45 to-void" aria-hidden />
      <div
        className="absolute inset-0 bg-gradient-to-r from-void/85 via-transparent to-void/40"
        aria-hidden
      />
      <div
        className="energy-grad animate-pulseglow absolute -left-32 top-1/3 h-96 w-96 rounded-full opacity-20 blur-[140px]"
        aria-hidden
      />

      {/* Texto gigante de fondo con parallax */}
      <motion.span
        style={{ y: parallaxY }}
        className="text-outline pointer-events-none absolute -right-6 top-24 hidden select-none font-display text-[11rem] leading-none opacity-60 lg:block"
        aria-hidden
      >
        ENERGY
      </motion.span>

      {/* Mancuerna flotante con parallax de mouse */}
      <motion.div
        style={{ x: fgX, y: fgY }}
        className="pointer-events-none absolute right-[7%] top-[24%] hidden lg:block"
        aria-hidden
      >
        <div className="animate-float" style={{ '--rot': '-14deg' } as React.CSSProperties}>
          <EquipmentArt
            kind="dumbbell"
            className="w-64 opacity-90 drop-shadow-[0_24px_40px_rgba(255,56,56,0.35)]"
          />
        </div>
      </motion.div>
      <motion.div
        style={{ x: fgX, y: fgY }}
        className="pointer-events-none absolute bottom-[16%] right-[9%] hidden lg:block"
        aria-hidden
      >
        <div
          className="animate-float"
          style={{ '--rot': '10deg', animationDelay: '1.2s' } as React.CSSProperties}
        >
          <EquipmentArt kind="kettlebell" className="w-28 opacity-80" />
        </div>
      </motion.div>

      <motion.div
        style={{ opacity: fade }}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-36 pt-36 sm:px-6 lg:px-8"
      >
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={active ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15 }}
          className="clip-tag inline-flex w-fit -rotate-1 items-center gap-2 bg-flame px-4 py-1.5 font-condensed text-xs font-bold uppercase tracking-[0.25em] text-void"
        >
          <Zap className="h-3.5 w-3.5 fill-void" aria-hidden />
          Desafía tus límites · Calle 160 #58C-18, Bogotá
        </motion.p>

        <h1 className="mt-6 overflow-hidden font-display uppercase leading-[0.88] tracking-wide text-bone">
          <span className="block text-[19vw] sm:text-[15vw] lg:text-[10.5rem]">
            <Letters text="NO ENTRENES" active={active} delay={0.25} />
          </span>
          <span className="block text-[19vw] sm:text-[15vw] lg:text-[10.5rem]">
            <Letters text="SOLO" active={active} delay={0.75} className="text-energy-grad" />
            <motion.span
              initial={{ scale: 0, rotate: -30 }}
              animate={active ? { scale: 1, rotate: 0 } : {}}
              transition={{ delay: 1.05, type: 'spring', stiffness: 200, damping: 12 }}
              className="ml-3 inline-block align-top text-volt sm:ml-5"
              aria-hidden
            >
              <Zap className="h-[0.55em] w-[0.55em] fill-volt drop-shadow-[0_0_18px_rgba(255,56,56,0.8)]" />
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={active ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.15 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-bone/85 sm:text-lg"
        >
          Únete a la <strong className="text-volt">familia FullEnergy</strong>: fuerza, funcional y alta
          intensidad con entrenamiento <span className="font-semibold text-bone">semi-personalizado</span>.
          Aquí nadie entrena solo.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={active ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.3 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <Magnetic>
            <a
              href={whatsappLink('Hola FullEnergy, quiero agendar mi clase de cortesía gratis')}
              target="_blank"
              rel="noreferrer"
              className="btn-shine clip-tag inline-flex items-center gap-2.5 bg-volt px-7 py-4 font-condensed text-base font-bold uppercase tracking-widest text-void shadow-[0_0_36px_rgba(255,56,56,0.4)] transition-transform duration-300 hover:scale-[1.04]"
            >
              <MessageCircle className="h-5 w-5 fill-void" aria-hidden />
              Agenda tu clase gratis
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#planes"
              className="clip-tag inline-flex items-center gap-2.5 border-2 border-bone/40 bg-void/40 px-7 py-4 font-condensed text-base font-bold uppercase tracking-widest text-bone backdrop-blur transition-all duration-300 hover:border-volt hover:text-volt"
            >
              <Play className="h-5 w-5 fill-current" aria-hidden />
              Ver planes
            </a>
          </Magnetic>
        </motion.div>

        {/* Contadores */}
        <motion.dl
          initial={{ opacity: 0, y: 30 }}
          animate={active ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.5 }}
          className="mt-16 grid max-w-3xl grid-cols-2 gap-6 border-t border-white/15 pt-8 sm:grid-cols-4"
        >
          {COUNTERS.map((c) => (
            <div key={c.label}>
              <dt className="order-2 mt-1 block text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-smoke">
                {c.label}
              </dt>
              <dd className="font-display text-4xl text-volt sm:text-5xl">
                <Counter value={c.value} suffix={c.suffix} />
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      {/* Indicador de scroll */}
      <motion.a
        href="#entrenamiento"
        style={{ opacity: fade }}
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-bone/70 transition-colors hover:text-volt"
        aria-label="Desliza hacia abajo para descubrir FullEnergy"
      >
        <span className="font-condensed text-[0.65rem] font-bold uppercase tracking-[0.4em]">Desliza</span>
        <span
          className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-current p-1.5"
          aria-hidden
        >
          <span className="animate-scrollhint h-2 w-1 rounded-full bg-volt" />
        </span>
        <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden />
      </motion.a>
    </section>
  );
}
