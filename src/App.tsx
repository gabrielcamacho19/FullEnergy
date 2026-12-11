import { AnimatePresence } from 'framer-motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Suspense, lazy, useCallback, useState } from 'react';
import Cursor from './components/Cursor';
import Marquee from './components/Marquee';
import Preloader from './components/Preloader';
import WhatsAppFloat from './components/WhatsAppFloat';
import { useLenis } from './hooks/useLenis';
import Accompanied from './sections/Accompanied';
import Contact from './sections/Contact';
import Faq from './sections/Faq';
import FinalCta from './sections/FinalCta';
import Footer from './sections/Footer';
import Hero from './sections/Hero';
import Navbar from './sections/Navbar';
import Plans from './sections/Plans';
import Schedules from './sections/Schedules';
import Scrollytelling from './sections/Scrollytelling';
import Services from './sections/Services';
import Team from './sections/Team';

// Secciones pesadas con code-splitting: se cargan solo al acercarse en el bundle
const Facilities = lazy(() => import('./sections/Facilities'));
const Transformations = lazy(() => import('./sections/Transformations'));
const Calculator = lazy(() => import('./sections/Calculator'));

function SectionFallback({ label }: { label: string }) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-void" role="status" aria-label={label}>
      <div className="h-3 w-56 -skew-x-12 overflow-hidden bg-white/10">
        <div className="energy-grad h-full w-1/2 animate-pulse" />
      </div>
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  useLenis();

  const handleLoaded = useCallback(() => {
    setLoading(false);
    // Recalcular posiciones de ScrollTrigger cuando el preloader desaparece
    window.setTimeout(() => ScrollTrigger.refresh(), 850);
  }, []);

  return (
    <div className="grain relative min-h-screen bg-void font-sans text-bone">
      <a
        href="#contenido"
        className="sr-only z-[150] bg-volt px-5 py-3 font-condensed text-sm font-bold uppercase tracking-widest text-void focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Saltar al contenido
      </a>

      <AnimatePresence>{loading && <Preloader onDone={handleLoaded} />}</AnimatePresence>

      <Cursor />
      <Navbar />
      <WhatsAppFloat />

      <main id="contenido">
        <Hero active={!loading} />
        <Scrollytelling />
        <Accompanied />

        {/* Marquee infinito */}
        <div className="overflow-hidden border-y-2 border-volt/50 bg-graphite py-2" aria-hidden>
          <Marquee items={['Desafía tus límites', 'Ponte en forma', 'Fuerza', 'Comunidad']} />
          <div className="opacity-60">
            <Marquee
              items={['FullEnergy', 'Semi-personalizado', 'Alta intensidad']}
              reverse
              variant="outline"
            />
          </div>
        </div>

        <Services />

        <Suspense fallback={<SectionFallback label="Cargando galería" />}>
          <Facilities />
        </Suspense>

        <Suspense fallback={<SectionFallback label="Cargando transformaciones" />}>
          <Transformations />
        </Suspense>

        <Plans />
        <Team />

        <Suspense fallback={<SectionFallback label="Cargando calculadora" />}>
          <Calculator />
        </Suspense>

        <Schedules />
        <Faq />
        <FinalCta />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
