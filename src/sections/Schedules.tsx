import { AnimatePresence, motion } from 'framer-motion';
import { Clock3, Flame, Moon, Smartphone, TicketCheck, User } from 'lucide-react';
import { useState } from 'react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { OPENING_HOURS, SCHEDULES, whatsappLink } from '../data/content';

const DAYS = Object.keys(SCHEDULES);
const JS_DAY_TO_INDEX: Record<number, number> = { 0: 6, 1: 0, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5 };

const INTENSITY_STYLES: Record<string, string> = {
  Alta: 'bg-flame/15 text-flame border-flame/40',
  Media: 'bg-amber-400/15 text-amber-300 border-amber-400/40',
  Baja: 'bg-volt/15 text-volt border-volt/40',
};

export default function Schedules() {
  const todayIndex = JS_DAY_TO_INDEX[new Date().getDay()] ?? 0;
  const [day, setDay] = useState(DAYS[todayIndex]);

  return (
    <section
      id="horarios"
      className="relative scroll-mt-20 overflow-hidden bg-graphite py-24 sm:py-32"
      aria-label="Horarios de clases"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Horarios"
          title={
            <>
              Tu semana,
              <br />
              <span className="text-volt">con energía programada</span>
            </>
          }
          description="Estos son nuestros horarios reales de apertura. Agenda tus clases en la app CrossHero o por WhatsApp: cupos limitados para que el entrenador pueda corregir a cada persona."
        />

        {/* Horarios de apertura reales (Instagram) */}
        <Reveal className="mt-12">
          <ul className="grid gap-4 sm:grid-cols-3" aria-label="Horarios de apertura">
            {OPENING_HOURS.map((row) => (
              <li key={row.days} className="flex items-start gap-3 border border-volt/40 bg-volt/[0.06] p-5">
                <Clock3 className="mt-0.5 h-6 w-6 shrink-0 text-volt" aria-hidden />
                <span>
                  <span className="block font-condensed text-sm font-bold uppercase tracking-widest text-flame">
                    {row.days}
                  </span>
                  <span className="mt-1 block font-display text-[1.35rem] leading-tight tracking-wide text-bone">
                    {row.hours}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex items-center gap-2 text-sm text-smoke">
            <Moon className="h-4 w-4 text-flame" aria-hidden /> Domingo: sin servicio. ¡Te esperamos desde el
            lunes a las 5:00 a.m.!
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Día de la semana">
            {DAYS.map((d, i) => (
              <button
                key={d}
                type="button"
                role="tab"
                aria-selected={day === d}
                onClick={() => setDay(d)}
                className={`clip-tag relative px-4 py-2.5 font-condensed text-sm font-bold uppercase tracking-widest transition-colors sm:px-6 ${
                  day === d
                    ? 'text-void'
                    : 'border border-white/20 text-bone/75 hover:border-volt hover:text-volt'
                }`}
              >
                {day === d && (
                  <motion.span
                    layoutId="day-thumb"
                    className="energy-grad absolute inset-0"
                    transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                    aria-hidden
                  />
                )}
                <span className="relative z-10">
                  {d}
                  {i === todayIndex && (
                    <span
                      className={`ml-2 inline-block h-2 w-2 rounded-full align-middle ${day === d ? 'bg-void' : 'bg-volt'}`}
                      aria-label="(hoy)"
                      title="Hoy"
                    />
                  )}
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-8 overflow-hidden border border-white/12 bg-void/60">
            <div
              className="hidden grid-cols-[110px_1fr_140px_150px_170px] gap-4 border-b border-white/10 bg-panel px-6 py-4 font-condensed text-xs font-bold uppercase tracking-[0.22em] text-smoke md:grid"
              aria-hidden
            >
              <span>Hora</span>
              <span>Clase</span>
              <span>Entrenador</span>
              <span>Intensidad</span>
              <span className="text-right">Cupos</span>
            </div>
            <AnimatePresence mode="wait">
              <motion.ul
                key={day}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
                variants={{ show: { transition: { staggerChildren: 0.06 } } }}
                aria-label={`Clases del ${day}`}
              >
                {SCHEDULES[day].length === 0 && (
                  <motion.li
                    variants={{ hidden: { opacity: 0, x: -24 }, show: { opacity: 1, x: 0 } }}
                    className="px-6 py-10 text-center"
                  >
                    <p className="font-display text-3xl uppercase text-bone">Domingo de descanso</p>
                    <p className="mt-2 text-smoke">
                      El gimnasio abre de nuevo el lunes a las 5:00 a.m. Agenda tu clase de cortesía gratis
                      para esa semana.
                    </p>
                  </motion.li>
                )}
                {SCHEDULES[day].map((cls) => {
                  const full = cls.spots === 0;
                  const few = cls.spots > 0 && cls.spots <= 4;
                  return (
                    <motion.li
                      key={cls.time + cls.name}
                      variants={{ hidden: { opacity: 0, x: -24 }, show: { opacity: 1, x: 0 } }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className={`grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-2 border-b border-white/5 px-5 py-4 transition-colors last:border-0 hover:bg-white/[0.03] sm:px-6 md:grid-cols-[110px_1fr_140px_150px_170px] ${full ? 'opacity-55' : ''}`}
                    >
                      <span className="flex items-center gap-2 font-display text-xl tracking-wide text-volt">
                        <Clock3 className="h-4 w-4 shrink-0 text-smoke" aria-hidden /> {cls.time}
                      </span>
                      <span className="font-semibold text-bone">{cls.name}</span>
                      <span className="hidden items-center gap-2 text-sm text-smoke md:flex">
                        <User className="h-4 w-4" aria-hidden /> {cls.coach}
                      </span>
                      <span>
                        <span
                          className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-condensed text-[0.65rem] font-bold uppercase tracking-widest ${INTENSITY_STYLES[cls.intensity]}`}
                        >
                          <Flame className="h-3 w-3" aria-hidden /> {cls.intensity}
                        </span>
                      </span>
                      <span className="text-right">
                        {full ? (
                          <span className="font-condensed text-xs font-bold uppercase tracking-widest text-flame">
                            Agotado
                          </span>
                        ) : (
                          <a
                            href={whatsappLink(
                              `Hola FullEnergy, quiero reservar "${cls.name}" el ${day} a las ${cls.time} con ${cls.coach}`,
                            )}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 font-condensed text-xs font-bold uppercase tracking-widest text-volt underline-offset-4 hover:underline"
                            aria-label={`${few ? `¡Últimos ${cls.spots} cupos!` : `${cls.spots} cupos · Reservar`} — ${cls.name}, ${day} a las ${cls.time}, con ${cls.coach}`}
                          >
                            <TicketCheck className="h-4 w-4" aria-hidden />
                            {few ? (
                              <span className="animate-pulse">¡Últimos {cls.spots} cupos!</span>
                            ) : (
                              `${cls.spots} cupos · Reservar`
                            )}
                          </a>
                        )}
                      </span>
                    </motion.li>
                  );
                })}
              </motion.ul>
            </AnimatePresence>
          </div>
          <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-smoke">
            <Smartphone className="h-4 w-4 text-volt" aria-hidden />
            Agenda tu entrenamiento a través de la app <strong className="text-bone">CrossHero</strong> o
            escríbenos al WhatsApp <strong className="text-bone">312 493 3736</strong>.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
