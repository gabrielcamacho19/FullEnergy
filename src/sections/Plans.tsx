import { BadgeCheck, Check, ChevronsRight, Smartphone } from 'lucide-react';
import PlanAnimals from '../components/PlanAnimals';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { PLANS, whatsappLink, type Plan } from '../data/content';

const cop = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });

function PlanCard({ plan, index }: { plan: Plan; index: number }) {
  const featured = plan.featured;
  const perMonth = Math.round(plan.price / plan.months);

  return (
    <Reveal delay={index * 0.12} className={featured ? 'lg:-mt-6' : ''}>
      <article
        className={`relative flex h-full flex-col p-7 ${
          featured
            ? 'border-2 border-volt bg-gradient-to-b from-volt/[0.14] to-graphite shadow-[0_0_60px_rgba(255,56,56,0.22)]'
            : 'border border-white/12 bg-graphite hover:border-volt/60'
        } transition-all duration-300 hover:-translate-y-2`}
        aria-label={`Plan ${plan.name} (${plan.animalLabel}): ${cop.format(plan.price)} por ${plan.periodLabel}`}
      >
        {plan.badge && (
          <span className="clip-tag absolute -top-4 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap bg-volt px-4 py-1.5 font-condensed text-xs font-bold uppercase tracking-widest text-void shadow-[0_0_24px_rgba(255,56,56,0.55)]">
            {plan.badge}
          </span>
        )}

        <div className="relative mx-auto h-36 w-44" aria-hidden>
          <div className="absolute inset-0 -z-0 scale-90 rounded-full bg-volt/10 blur-2xl" />
          <PlanAnimals
            animal={plan.animal}
            className="relative h-full w-full drop-shadow-[0_14px_28px_rgba(0,0,0,0.55)]"
          />
        </div>

        <h3 className="mt-2 text-center font-display text-4xl uppercase leading-none text-bone">
          Plan <span className={featured ? 'text-volt' : 'text-bone'}>{plan.name}</span>
        </h3>
        <p className="mt-1 text-center font-condensed text-xs font-bold uppercase tracking-[0.3em] text-smoke">
          El {plan.animalLabel}
        </p>

        <div className="mt-6 text-center">
          <p className="font-display text-[2.75rem] leading-none text-bone">{cop.format(plan.price)}</p>
          <p className="mt-1.5 font-condensed text-xs font-bold uppercase tracking-[0.25em] text-flame">
            {plan.periodLabel}
          </p>
          <p className="mt-2 text-sm text-smoke" aria-label={`Equivale a ${cop.format(perMonth)} al mes`}>
            {plan.months > 1 ? (
              <>
                Equivale a <span className="font-semibold text-volt">{cop.format(perMonth)}/mes</span>
              </>
            ) : (
              'Sin amarre · renuevas mes a mes'
            )}
          </p>
        </div>

        <ul className="mt-7 flex-1 space-y-3 border-t border-white/10 pt-6">
          {plan.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-[0.95rem] text-bone/90">
              <span className="mt-[7px] h-2 w-2 shrink-0 rotate-45 bg-volt" aria-hidden />
              {f}
            </li>
          ))}
        </ul>

        <a
          href={whatsappLink(
            `Hola FullEnergy, quiero el Plan ${plan.name} (${cop.format(plan.price)} · ${plan.periodLabel}). ¿Me cuentan cómo empiezo?`,
          )}
          target="_blank"
          rel="noreferrer"
          className={`btn-shine clip-tag mt-8 inline-flex items-center justify-center gap-2 px-6 py-4 font-condensed text-base font-bold uppercase tracking-widest transition-all duration-300 hover:scale-[1.02] ${
            featured
              ? 'bg-volt text-void shadow-[0_0_30px_rgba(255,56,56,0.4)]'
              : 'border-2 border-bone/30 text-bone hover:border-volt hover:text-volt'
          }`}
        >
          <BadgeCheck className="h-5 w-5" aria-hidden />
          {plan.cta}
        </a>
      </article>
    </Reveal>
  );
}

export default function Plans() {
  return (
    <section
      id="planes"
      className="relative scroll-mt-20 overflow-hidden bg-void py-24 sm:py-32"
      aria-label="Planes y precios"
    >
      <div
        className="absolute left-1/2 top-0 h-80 w-[42rem] max-w-none -translate-x-1/2 rounded-full bg-volt opacity-[0.09] blur-[130px]"
        aria-hidden
      />
      <span
        className="text-outline pointer-events-none absolute -top-2 left-0 select-none font-display text-[6rem] leading-none opacity-40 lg:text-[9rem]"
        aria-hidden
      >
        PONTE EN FORMA
      </span>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Planes FullEnergy"
          title={
            <>
              Ponte en <span className="text-energy-grad">forma</span>
              <span className="mt-1 block text-3xl sm:text-4xl lg:text-5xl">
                Elige tu plan y alcanza tu mejor versión
              </span>
            </>
          }
          description="Tres planes, los mismos beneficios de familia: entrenamiento semi-personalizado, clases grupales, valoración física, guía de alimentación, fuerza y resistencia, 3 invitados al mes y diario de entrenamiento. Tú eliges la duración."
        />

        <div className="mt-20 grid items-stretch gap-6 lg:grid-cols-3 lg:gap-8">
          {PLANS.map((plan, i) => (
            <PlanCard key={plan.name} plan={plan} index={i} />
          ))}
        </div>

        {/* Franja CrossHero, como en el post oficial de planes */}
        <Reveal delay={0.15} className="mt-14">
          <div className="relative flex flex-wrap items-center justify-center gap-x-6 gap-y-3 overflow-hidden bg-[#B3001B] px-6 py-5 text-white shadow-[0_18px_50px_rgba(255,56,56,0.35)] sm:justify-between sm:px-10">
            <span className="flex items-center gap-4">
              <Smartphone className="h-9 w-9 shrink-0" aria-hidden />
              <span className="font-condensed text-lg font-bold uppercase leading-tight tracking-wide sm:text-2xl">
                Importante: agenda tu entrenamiento a través de la app{' '}
                <span className="bg-void px-2 py-0.5 text-volt">CrossHero</span>
              </span>
            </span>
            <ChevronsRight className="hidden h-10 w-10 shrink-0 lg:block" aria-hidden />
            <span className="hidden font-display text-2xl italic tracking-widest sm:block" aria-hidden>
              FE <span className="text-volt">|</span>{' '}
              <span className="text-sm tracking-[0.3em]">Desafía tus límites</span>
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-8 flex flex-wrap items-center justify-center gap-2 text-center text-sm text-smoke">
            <Check className="h-4 w-4 text-volt" aria-hidden />
            ¿No sabes cuál elegir? Escríbenos al{' '}
            <a
              className="font-semibold text-volt underline-offset-4 hover:underline"
              href={whatsappLink('Hola FullEnergy, ¿me ayudan a elegir entre Eagle, Lion y Shark?')}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp 312 493 3736
            </a>{' '}
            y te asesoramos gratis. Tu primera clase de cortesía también es gratis.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
