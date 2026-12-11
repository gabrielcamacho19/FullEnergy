import { animate, motion } from 'framer-motion';
import { Calculator as CalcIcon, Flame, HeartPulse, Scale, Ruler, Cake, Activity } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { whatsappLink } from '../data/content';

const ACTIVITIES = [
  { label: 'Sedentario', factor: 1.2 },
  { label: 'Ligero (1–3 días)', factor: 1.375 },
  { label: 'Moderado (3–5 días)', factor: 1.55 },
  { label: 'Intenso (6–7 días)', factor: 1.725 },
] as const;

const GOALS = [
  { label: 'Perder grasa', delta: -450 },
  { label: 'Mantenerme', delta: 0 },
  { label: 'Ganar músculo', delta: 300 },
] as const;

function useAnimatedNumber(value: number, decimals = 0) {
  const [display, setDisplay] = useState(value);
  const prev = useRef(value);
  useEffect(() => {
    const controls = animate(prev.current, value, {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Number(v.toFixed(decimals))),
    });
    prev.current = value;
    return () => controls.stop();
  }, [value, decimals]);
  return display;
}

function SliderField({
  label,
  icon: Icon,
  value,
  min,
  max,
  step = 1,
  unit,
  onChange,
  id,
}: {
  label: string;
  icon: typeof Scale;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit: string;
  onChange: (v: number) => void;
  id: string;
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <label
          htmlFor={id}
          className="flex items-center gap-2 font-condensed text-sm font-bold uppercase tracking-widest text-bone/90"
        >
          <Icon className="h-4 w-4 text-volt" aria-hidden /> {label}
        </label>
        <span className="font-display text-2xl text-volt" aria-live="polite">
          {value}
          <span className="ml-1 text-sm text-smoke">{unit}</span>
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 w-full accent-[#FF3838] [&::-webkit-slider-thumb]:cursor-pointer"
        aria-valuetext={`${value} ${unit}`}
      />
      <div className="mt-1 flex justify-between text-[0.65rem] uppercase tracking-widest text-smoke">
        <span>
          {min} {unit}
        </span>
        <span>
          {max} {unit}
        </span>
      </div>
    </div>
  );
}

export default function Calculator() {
  const [sex, setSex] = useState<'f' | 'm'>('f');
  const [age, setAge] = useState(28);
  const [weight, setWeight] = useState(68);
  const [height, setHeight] = useState(165);
  const [activity, setActivity] = useState(1);
  const [goal, setGoal] = useState(0);

  const results = useMemo(() => {
    const m = height / 100;
    const bmi = weight / (m * m);
    const bmr = 10 * weight + 6.25 * height - 5 * age + (sex === 'm' ? 5 : -161);
    const tdee = bmr * ACTIVITIES[activity].factor;
    const target = Math.round(tdee + GOALS[goal].delta);
    return { bmi, tdee: Math.round(tdee), target };
  }, [sex, age, weight, height, activity, goal]);

  const bmiAnim = useAnimatedNumber(results.bmi, 1);
  const kcalAnim = useAnimatedNumber(results.target);

  const bmiInfo =
    results.bmi < 18.5
      ? {
          label: 'Bajo peso',
          color: 'text-sky-300',
          note: 'Un plan de fuerza + superávit controlado te ayudará a ganar masa.',
        }
      : results.bmi < 25
        ? {
            label: 'Saludable',
            color: 'text-volt',
            note: 'Vas bien: ahora toca progresar fuerza y composición, no solo peso.',
          }
        : results.bmi < 30
          ? {
              label: 'Sobrepeso',
              color: 'text-amber-300',
              note: 'Con déficit moderado y entrenamiento acompañado lo cambias en meses.',
            }
          : {
              label: 'Obesidad',
              color: 'text-flame',
              note: 'Necesitas plan y seguimiento cercano: aquí lo armamos paso a paso, sin juicios.',
            };

  const bmiPct = Math.min(100, Math.max(0, ((results.bmi - 14) / (40 - 14)) * 100));

  return (
    <section
      id="calculadora"
      className="relative scroll-mt-20 overflow-hidden bg-void py-24 sm:py-32"
      aria-label="Calculadora de IMC y calorías"
    >
      <div className="dot-grid absolute right-0 top-0 h-64 w-64 opacity-40" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Calculadora"
          title={
            <>
              Tu punto de partida,
              <br />
              <span className="text-energy-grad">en 10 segundos</span>
            </>
          }
          description="Calcula tu IMC y tus calorías diarias estimadas. Es el mismo primer paso que hacemos en tu valoración gratuita en el gimnasio."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          {/* Controles */}
          <Reveal className="lg:col-span-3">
            <div className="h-full border border-white/12 bg-graphite p-7 sm:p-9">
              <fieldset>
                <legend className="flex items-center gap-2 font-condensed text-sm font-bold uppercase tracking-widest text-bone/90">
                  <CalcIcon className="h-4 w-4 text-volt" aria-hidden /> Sexo biológico
                </legend>
                <div className="mt-3 grid grid-cols-2 gap-3" role="radiogroup" aria-label="Sexo biológico">
                  {(
                    [
                      { key: 'f', label: 'Femenino' },
                      { key: 'm', label: 'Masculino' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      role="radio"
                      aria-checked={sex === opt.key}
                      onClick={() => setSex(opt.key)}
                      className={`relative py-3.5 font-condensed text-sm font-bold uppercase tracking-widest transition-colors ${sex === opt.key ? 'text-void' : 'border border-white/20 text-bone/80 hover:border-volt hover:text-volt'}`}
                    >
                      {sex === opt.key && (
                        <motion.span
                          layoutId="sex-thumb"
                          className="energy-grad absolute inset-0"
                          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                          aria-hidden
                        />
                      )}
                      <span className="relative z-10">{opt.label}</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="mt-8 grid gap-8 sm:grid-cols-3">
                <SliderField
                  id="calc-edad"
                  label="Edad"
                  icon={Cake}
                  value={age}
                  min={12}
                  max={80}
                  unit="años"
                  onChange={setAge}
                />
                <SliderField
                  id="calc-peso"
                  label="Peso"
                  icon={Scale}
                  value={weight}
                  min={35}
                  max={160}
                  unit="kg"
                  onChange={setWeight}
                />
                <SliderField
                  id="calc-altura"
                  label="Altura"
                  icon={Ruler}
                  value={height}
                  min={120}
                  max={215}
                  unit="cm"
                  onChange={setHeight}
                />
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="calc-actividad"
                    className="flex items-center gap-2 font-condensed text-sm font-bold uppercase tracking-widest text-bone/90"
                  >
                    <Activity className="h-4 w-4 text-volt" aria-hidden /> Actividad diaria
                  </label>
                  <select
                    id="calc-actividad"
                    value={activity}
                    onChange={(e) => setActivity(Number(e.target.value))}
                    className="mt-3 w-full border border-white/20 bg-panel px-4 py-3.5 text-bone focus:border-volt focus:outline-none"
                  >
                    {ACTIVITIES.map((a, i) => (
                      <option key={a.label} value={i}>
                        {a.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <span className="flex items-center gap-2 font-condensed text-sm font-bold uppercase tracking-widest text-bone/90">
                    <Flame className="h-4 w-4 text-volt" aria-hidden /> Tu objetivo
                  </span>
                  <div className="mt-3 flex border border-white/20" role="radiogroup" aria-label="Objetivo">
                    {GOALS.map((g, i) => (
                      <button
                        key={g.label}
                        type="button"
                        role="radio"
                        aria-checked={goal === i}
                        onClick={() => setGoal(i)}
                        className={`flex-1 px-2 py-3.5 text-center font-condensed text-xs font-bold uppercase tracking-wider transition-colors sm:text-sm ${goal === i ? 'bg-volt text-void' : 'text-bone/75 hover:text-volt'}`}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-6 text-xs leading-relaxed text-smoke">
                Estimación con la fórmula de Mifflin-St Jeor. No reemplaza la valoración profesional: por eso
                tu primera medición en FullEnergy es gratuita.
              </p>
            </div>
          </Reveal>

          {/* Resultados animados */}
          <Reveal delay={0.12} className="lg:col-span-2">
            <div className="flex h-full flex-col gap-6">
              <div className="relative overflow-hidden border-2 border-volt/70 bg-gradient-to-b from-volt/10 to-graphite p-7">
                <p className="flex items-center gap-2 font-condensed text-xs font-bold uppercase tracking-[0.25em] text-smoke">
                  <HeartPulse className="h-4 w-4 text-volt" aria-hidden /> Tu IMC
                </p>
                <p className="mt-2 font-display text-6xl leading-none text-bone">
                  {bmiAnim.toFixed(1).replace('.', ',')}
                  <span
                    className={`ml-3 align-middle font-condensed text-lg font-bold uppercase tracking-widest ${bmiInfo.color}`}
                  >
                    {bmiInfo.label}
                  </span>
                </p>
                <div className="relative mt-5 h-3 w-full overflow-hidden rounded-full" aria-hidden>
                  <div className="absolute inset-0 flex">
                    <span className="h-full w-[17%] bg-sky-400" />
                    <span className="h-full w-[25%] bg-volt" />
                    <span className="h-full w-[19%] bg-amber-400" />
                    <span className="h-full flex-1 bg-flame" />
                  </div>
                  <motion.span
                    animate={{ left: `${bmiPct}%` }}
                    transition={{ type: 'spring', stiffness: 140, damping: 20 }}
                    className="absolute top-1/2 h-6 w-[3px] -translate-x-1/2 -translate-y-1/2 bg-white shadow-[0_0_8px_rgba(0,0,0,0.8)]"
                  />
                </div>
                <div
                  className="mt-1.5 flex justify-between text-[0.62rem] uppercase tracking-widest text-smoke"
                  aria-hidden
                >
                  <span>Bajo</span>
                  <span>Saludable</span>
                  <span>Sobrepeso</span>
                  <span>Obesidad</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-bone/85">{bmiInfo.note}</p>
              </div>

              <div className="flex-1 border border-white/12 bg-graphite p-7">
                <p className="flex items-center gap-2 font-condensed text-xs font-bold uppercase tracking-[0.25em] text-smoke">
                  <Flame className="h-4 w-4 text-flame" aria-hidden /> Calorías para tu objetivo
                </p>
                <p className="mt-2 font-display text-6xl leading-none text-volt">
                  {Math.round(kcalAnim).toLocaleString('es-CO')}
                  <span className="ml-2 align-middle font-condensed text-base font-bold uppercase tracking-widest text-smoke">
                    kcal/día
                  </span>
                </p>
                <p className="mt-4 text-sm leading-relaxed text-smoke">
                  Gasto diario estimado:{' '}
                  <strong className="text-bone">{results.tdee.toLocaleString('es-CO')} kcal</strong>. Para{' '}
                  <strong className="text-bone">{GOALS[goal].label.toLowerCase()}</strong> te sugerimos unas{' '}
                  <strong className="text-volt">{results.target.toLocaleString('es-CO')} kcal/día</strong>.
                </p>
                <a
                  href={whatsappLink(
                    `Hola FullEnergy, calculé mi IMC (${results.bmi.toFixed(1)}) y unas ${results.target} kcal/día. Quiero mi valoración gratuita para armar mi plan.`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-shine clip-tag mt-6 inline-flex w-full items-center justify-center gap-2 bg-volt px-6 py-3.5 font-condensed text-sm font-bold uppercase tracking-widest text-void transition-transform duration-300 hover:scale-[1.02]"
                >
                  Quiero mi plan personalizado
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
