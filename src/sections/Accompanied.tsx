import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { CalendarRange, Check, ClipboardCheck, TrendingUp, UserCheck, X } from 'lucide-react';
import { useRef } from 'react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { COMPARISON, IMAGES, STEPS } from '../data/content';

const STEP_ICONS = [ClipboardCheck, CalendarRange, UserCheck, TrendingUp];

export default function Accompanied() {
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 45%'] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const { scrollYProgress: imgProgress } = useScroll({ target: imgRef, offset: ['start end', 'end start'] });
  const imgY = useTransform(imgProgress, [0, 1], ['-8%', '8%']);

  return (
    <section
      id="entrenamiento"
      className="relative scroll-mt-20 overflow-hidden bg-void py-24 sm:py-32"
      aria-label="Entrenamiento acompañado"
    >
      <span
        className="text-outline pointer-events-none absolute -left-4 top-10 select-none font-display text-[7rem] leading-none opacity-40 lg:text-[11rem]"
        aria-hidden
      >
        ACOMPAÑADO
      </span>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Entrenamiento acompañado"
          title={
            <>
              Aquí nadie
              <br />
              <span className="text-energy-grad">entrena solo</span>
            </>
          }
          description="La diferencia no es la máquina más nueva: es tener un entrenador que te conoce, te corrige y te hace seguimiento. Así funciona en FullEnergy:"
        />

        <div className="mt-16 grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Imagen con parallax */}
          <Reveal className="relative order-2 lg:order-1 lg:sticky lg:top-28">
            <div ref={imgRef} className="relative overflow-hidden border border-white/10">
              <motion.img
                src={IMAGES.coachAssist}
                alt="Miembro de FullEnergy entrenando con barra bajo la supervisión de su entrenador"
                loading="lazy"
                style={reduce ? undefined : { y: imgY }}
                className="h-[420px] w-full scale-[1.18] object-cover sm:h-[520px]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-void/85 via-transparent to-transparent"
                aria-hidden
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <p className="max-w-xs font-condensed text-lg font-semibold uppercase leading-tight text-bone">
                  Tu técnica, <span className="text-volt">revisada</span> en cada sesión.
                </p>
                <span className="clip-tag shrink-0 bg-volt px-3 py-1.5 font-condensed text-xs font-bold uppercase tracking-widest text-void">
                  Entrenador en piso
                </span>
              </div>
            </div>
            <div
              className="dot-grid-volt absolute -bottom-8 -right-4 -z-0 h-32 w-32 opacity-60 sm:-right-8"
              aria-hidden
            />
          </Reveal>

          {/* Timeline de 4 pasos */}
          <div ref={listRef} className="relative order-1 space-y-6 lg:order-2">
            <span className="absolute bottom-4 left-[27px] top-4 w-[3px] bg-white/10" aria-hidden>
              <motion.span
                style={{ scaleY: reduce ? 1 : lineScale }}
                className="energy-grad block h-full w-full origin-top"
              />
            </span>
            {STEPS.map((step, i) => {
              const Icon = STEP_ICONS[i];
              return (
                <Reveal key={step.title} delay={i * 0.06}>
                  <div className="group relative flex gap-5">
                    <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center border-2 border-volt bg-graphite text-volt shadow-[0_0_24px_rgba(255,56,56,0.25)] transition-all duration-300 group-hover:rotate-6 group-hover:bg-volt group-hover:text-void">
                      <Icon className="h-6 w-6" aria-hidden />
                    </span>
                    <article className="flex-1 border border-white/10 bg-graphite/80 p-6 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-volt/50">
                      <p className="font-display text-lg tracking-widest text-flame">PASO 0{i + 1}</p>
                      <h3 className="mt-1 font-display text-3xl uppercase leading-none text-bone">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-smoke sm:text-base">{step.text}</p>
                      <p className="mt-3 inline-block bg-white/5 px-3 py-1 font-condensed text-xs font-bold uppercase tracking-widest text-volt">
                        {step.detail}
                      </p>
                    </article>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Comparativo: solo vs acompañado */}
        <Reveal className="mt-20">
          <h3 className="text-center font-display text-4xl uppercase text-bone sm:text-5xl">
            Gimnasio solo <span className="text-flame">vs</span> <span className="text-volt">FullEnergy</span>
          </h3>
        </Reveal>
        <div className="relative mt-10 grid gap-6 md:grid-cols-2 md:gap-10">
          <span
            className="clip-tag absolute left-1/2 top-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 bg-flame px-5 py-2 font-display text-2xl tracking-widest text-white shadow-[0_0_30px_rgba(255,61,46,0.6)] md:block"
            aria-hidden
          >
            VS
          </span>

          <Reveal>
            <article
              className="h-full border border-white/10 bg-graphite/60 p-7 opacity-90 sm:p-9"
              aria-label="Entrenar en un gimnasio convencional sin acompañamiento"
            >
              <h4 className="font-display text-3xl uppercase text-bone/70">Gimnasio solo</h4>
              <ul className="mt-6 space-y-4">
                {COMPARISON.solo.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-smoke">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-flame/15 text-flame">
                      <X className="h-4 w-4" aria-hidden />
                    </span>
                    <span className="text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>

          <Reveal delay={0.15}>
            <article
              className="relative h-full overflow-hidden border-2 border-volt bg-gradient-to-b from-volt/10 to-graphite p-7 shadow-[0_0_50px_rgba(255,56,56,0.15)] sm:p-9"
              aria-label="Entrenar en FullEnergy con acompañamiento"
            >
              <span className="clip-tag absolute right-0 top-5 bg-volt px-4 py-1 font-condensed text-xs font-bold uppercase tracking-widest text-void">
                Tú, aquí
              </span>
              <h4 className="font-display text-3xl uppercase text-volt">FullEnergy acompañado</h4>
              <ul className="mt-6 space-y-4">
                {COMPARISON.fullenergy.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-bone">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-volt text-void">
                      <Check className="h-4 w-4" strokeWidth={3} aria-hidden />
                    </span>
                    <span className="text-base font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
