import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { MessageCircle, Zap } from 'lucide-react';
import { useRef } from 'react';
import Magnetic from '../components/Magnetic';
import Marquee from '../components/Marquee';
import Reveal from '../components/Reveal';
import { whatsappLink } from '../data/content';

export default function FinalCta() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const yBack = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const rot = useTransform(scrollYProgress, [0, 1], [6, -10]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-graphite py-28 sm:py-36"
      aria-label="Llamado a la acción final"
    >
      {/* Fondo animado */}
      <motion.div
        style={reduce ? undefined : { y: yBack }}
        className="pointer-events-none absolute inset-x-0 top-2 -rotate-2 opacity-70"
        aria-hidden
      >
        <Marquee items={['PONTE EN FORMA', 'DESAFÍA TUS LÍMITES']} variant="outline" />
      </motion.div>
      <div
        className="energy-grad animate-pulseglow absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.13] blur-[110px]"
        aria-hidden
      />
      <div className="dot-grid-volt absolute bottom-0 left-0 h-48 w-72 opacity-40" aria-hidden />
      <div className="dot-grid absolute right-0 top-0 h-48 w-72 opacity-40" aria-hidden />

      <motion.div
        style={reduce ? undefined : { rotate: rot }}
        className="absolute -right-8 bottom-10 hidden lg:block"
        aria-hidden
      >
        <span className="animate-spinSlow relative grid h-36 w-36 place-items-center">
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
            <defs>
              <path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
            </defs>
            <text className="fill-volt font-condensed text-[10.5px] font-bold uppercase tracking-[0.32em]">
              <textPath href="#circ">Desafía tus límites · FullEnergy · Desafía tus límites ·</textPath>
            </text>
          </svg>
          <Zap className="h-10 w-10 fill-volt text-volt" />
        </span>
      </motion.div>

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6">
        <Reveal>
          <p className="font-condensed text-sm font-bold uppercase tracking-[0.4em] text-flame">
            Tu clase de cortesía es gratis
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-4 font-display uppercase leading-[0.9] text-bone">
            <span className="block text-[16vw] sm:text-8xl lg:text-9xl">Agenda tu clase</span>
            <span className="text-energy-grad block text-[16vw] sm:text-8xl lg:text-9xl">Gratis. Hoy.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-bone/80">
            Escríbenos “Hola” al WhatsApp 312 493 3736 y agenda tu clase de cortesía: entrenamiento
            semi-personalizado en la familia FullEnergy. Sin compromiso.
          </p>
        </Reveal>
        <Reveal delay={0.24}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Magnetic>
              <a
                href={whatsappLink('Hola FullEnergy, quiero agendar mi clase de cortesía gratis')}
                target="_blank"
                rel="noreferrer"
                className="btn-shine clip-tag inline-flex items-center gap-3 bg-volt px-9 py-5 font-condensed text-lg font-bold uppercase tracking-widest text-void shadow-[0_0_44px_rgba(255,56,56,0.45)] transition-transform duration-300 hover:scale-[1.05]"
              >
                <MessageCircle className="h-6 w-6 fill-void" aria-hidden />
                Empezar por WhatsApp
              </a>
            </Magnetic>
            <a
              href="#planes"
              className="clip-tag inline-flex items-center gap-2 border-2 border-bone/35 px-8 py-5 font-condensed text-base font-bold uppercase tracking-widest text-bone transition-all duration-300 hover:border-volt hover:text-volt"
            >
              Ver planes
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
