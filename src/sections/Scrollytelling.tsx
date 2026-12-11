import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import EquipmentArt, { type EquipmentKind } from '../components/EquipmentArt';
import Reveal from '../components/Reveal';
import { ZONES } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

const KINDS: EquipmentKind[] = ['dumbbell', 'machine', 'bike', 'kettlebell'];
const SECONDARY: EquipmentKind[] = ['plate', 'barbell', 'plate', 'dumbbell'];

function StaticFallback() {
  return (
    <section className="relative px-4 py-24 sm:px-6 lg:px-8" aria-label="Zonas del gimnasio">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="font-display text-5xl uppercase text-bone">Recorre el gimnasio</h2>
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {ZONES.map((z, i) => (
            <article key={z.id} className="border border-white/10 bg-graphite p-8">
              <EquipmentArt kind={KINDS[i]} className="h-36 w-36" />
              <h3 className="mt-4 font-display text-3xl uppercase text-volt">{z.name}</h3>
              <p className="mt-2 text-smoke">{z.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Scrollytelling() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [zone, setZone] = useState(0);

  useEffect(() => {
    if (reduce || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('.eq-item');
      const secs = gsap.utils.toArray<HTMLElement>('.eq-sec');
      const texts = gsap.utils.toArray<HTMLElement>('.eq-text');

      items.forEach((el) => gsap.set(el, { xPercent: -50, yPercent: -50, opacity: 0 }));
      secs.forEach((el) => gsap.set(el, { opacity: 0, scale: 0.7 }));
      texts.forEach((el, i) => gsap.set(el, { opacity: i === 0 ? 1 : 0, y: 24 }));

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=2600',
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => setZone(Math.min(3, Math.floor(self.progress * 4))),
        },
      });

      // La barra lateral se llena con todo el recorrido
      tl.fromTo('.zone-progress-fill', { scaleY: 0 }, { scaleY: 1, duration: 16, ease: 'none' }, 0);
      // Rotación continua de fondo
      tl.to('.eq-orbit', { rotation: 180, duration: 16, ease: 'none' }, 0);

      ZONES.forEach((_, i) => {
        const t = i * 4;
        if (i === 0) {
          gsap.set(items[0], { opacity: 1, x: 0, rotation: -6, scale: 1 });
          gsap.set(secs[0], { opacity: 1, scale: 1 });
          tl.to({ r: 0 }, { r: 1, duration: 3.2 }, t); // pausa con la primera zona visible
        } else {
          tl.fromTo(
            items[i],
            { opacity: 0, x: -220, rotation: -28, scale: 0.7 },
            { opacity: 1, x: 0, rotation: i % 2 ? 8 : -8, scale: 1, duration: 0.9 },
            t,
          );
          tl.fromTo(
            secs[i],
            { opacity: 0, scale: 0.6, rotation: -40 },
            { opacity: 1, scale: 1, rotation: 12, duration: 0.9 },
            t + 0.15,
          );
          tl.fromTo(texts[i], { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.7 }, t + 0.25);
          tl.to({ r: 0 }, { r: 1, duration: 2.2 }, t + 0.9);
        }
        if (i < ZONES.length - 1) {
          tl.to(items[i], { opacity: 0, x: 240, rotation: 26, scale: 0.75, duration: 0.8 }, t + 3.2);
          tl.to(secs[i], { opacity: 0, scale: 0.7, duration: 0.8 }, t + 3.2);
          tl.to(texts[i], { opacity: 0, y: -24, duration: 0.7 }, t + 3.2);
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reduce]);

  if (reduce) return <StaticFallback />;

  return (
    <section
      ref={sectionRef}
      className="relative flex h-svh min-h-[620px] flex-col overflow-hidden bg-graphite"
      aria-label="Recorrido por las zonas del gimnasio"
    >
      {/* Fondo decorativo */}
      <div className="dot-grid absolute left-0 top-0 h-72 w-72 opacity-50" aria-hidden />
      <div
        className="eq-orbit pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-volt/20 lg:left-[58%]"
        aria-hidden
      />
      <div
        className="energy-grad absolute -right-24 bottom-0 h-72 w-72 rounded-full opacity-15 blur-[120px]"
        aria-hidden
      />
      <span
        className="text-outline pointer-events-none absolute bottom-4 right-2 select-none font-display text-[6rem] leading-none opacity-50 lg:text-[9rem]"
        aria-hidden
      >
        ZONAS
      </span>

      <div className="relative mx-auto w-full max-w-7xl px-4 pt-28 sm:px-6 lg:px-8">
        <p className="font-condensed text-xs font-bold uppercase tracking-[0.35em] text-flame">
          Mientras bajas…
        </p>
        <h2 className="mt-2 font-display text-4xl uppercase leading-none text-bone sm:text-5xl">
          Un gimnasio, <span className="text-volt">cuatro mundos</span>
        </h2>
      </div>

      {/* Barra lateral de progreso por zona */}
      <div className="absolute left-4 top-1/2 z-20 hidden -translate-y-1/2 md:block lg:left-10" aria-hidden>
        <div className="relative flex flex-col gap-8">
          <span className="absolute left-[7px] top-1 h-[calc(100%-0.5rem)] w-[3px] bg-white/15">
            <span
              className="zone-progress-fill energy-grad block h-full w-full origin-top"
              style={{ transform: 'scaleY(0)' }}
            />
          </span>
          {ZONES.map((z, i) => (
            <span key={z.id} className="relative flex items-center gap-4">
              <span
                className={`h-4 w-4 -rotate-45 border-2 transition-all duration-300 ${
                  zone === i
                    ? 'scale-125 border-volt bg-volt shadow-[0_0_16px_rgba(255,56,56,0.8)]'
                    : 'border-bone/50 bg-graphite'
                }`}
              />
              <span
                className={`font-condensed text-sm font-bold uppercase tracking-[0.2em] transition-colors duration-300 ${
                  zone === i ? 'text-volt' : 'text-bone/40'
                }`}
              >
                {z.name}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Equipos que rotan/escalan con el scroll */}
      {ZONES.map((z, i) => (
        <div key={z.id} className="pointer-events-none absolute inset-0" aria-hidden>
          <div
            className="eq-item absolute left-1/2 top-[46%] w-[68vw] max-w-[420px] lg:left-[58%]"
            style={{ opacity: i === 0 ? 1 : 0 }}
          >
            <EquipmentArt kind={KINDS[i]} className="w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]" />
          </div>
          <div
            className="eq-sec absolute left-[16%] top-[58%] hidden w-32 sm:block lg:left-[38%]"
            style={{ opacity: i === 0 ? 1 : 0 }}
          >
            <EquipmentArt kind={SECONDARY[i]} className="w-full opacity-80" />
          </div>
        </div>
      ))}

      {/* Textos por zona */}
      <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-10 sm:px-6 lg:px-8" aria-live="polite">
        <div className="mx-auto max-w-7xl">
          <div className="relative min-h-[150px] max-w-xl md:ml-24 lg:ml-36">
            {ZONES.map((z, i) => (
              <article
                key={z.id}
                className="eq-text absolute inset-x-0 bottom-0"
                style={{ opacity: i === 0 ? 1 : 0 }}
                aria-hidden={zone !== i}
              >
                <p className="font-condensed text-sm font-bold uppercase tracking-[0.3em] text-flame">
                  Zona 0{i + 1} — {z.name}
                </p>
                <h3 className="mt-1 font-display text-4xl uppercase leading-[0.95] text-bone sm:text-5xl">
                  {z.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-bone/80 sm:text-base">{z.text}</p>
                <p className="clip-tag mt-4 inline-block bg-volt/15 px-3 py-1 font-condensed text-xs font-bold uppercase tracking-widest text-volt">
                  {z.stat}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
