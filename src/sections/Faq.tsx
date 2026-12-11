import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { FAQS, whatsappLink } from '../data/content';

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative scroll-mt-20 bg-void py-24 sm:py-32"
      aria-label="Preguntas frecuentes"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Preguntas frecuentes"
          title={
            <>
              Antes de
              <br />
              <span className="text-energy-grad">dar el primer paso</span>
            </>
          }
        />

        <div className="mt-12 space-y-3">
          {FAQS.map((faq, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={faq.q} delay={i * 0.05}>
                <div
                  className={`border transition-colors duration-300 ${isOpen ? 'border-volt/60 bg-graphite' : 'border-white/12 bg-graphite/60 hover:border-white/30'}`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-btn-${i}`}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span
                        className={`font-condensed text-lg font-semibold uppercase tracking-wide sm:text-xl ${isOpen ? 'text-volt' : 'text-bone'}`}
                      >
                        {faq.q}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.25 }}
                        className={`grid h-9 w-9 shrink-0 place-items-center border ${isOpen ? 'border-volt bg-volt text-void' : 'border-white/25 text-bone'}`}
                        aria-hidden
                      >
                        <Plus className="h-5 w-5" />
                      </motion.span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${i}`}
                        role="region"
                        aria-labelledby={`faq-btn-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 leading-relaxed text-smoke">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.15}>
          <p className="mt-10 text-center text-smoke">
            ¿Otra duda?{' '}
            <a
              href={whatsappLink('Hola FullEnergy, tengo una pregunta')}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-volt underline-offset-4 hover:underline"
            >
              Pregúntanos por WhatsApp
            </a>{' '}
            — respondemos el mismo día.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
