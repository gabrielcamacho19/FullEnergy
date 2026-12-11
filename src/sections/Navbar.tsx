import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';
import Logo from '../components/Logo';
import Magnetic from '../components/Magnetic';
import { NAV_LINKS, whatsappLink } from '../data/content';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      {/* Barra de progreso de scroll */}
      <motion.div
        style={{ scaleX: progress }}
        className="energy-grad fixed inset-x-0 top-0 z-[110] h-[3px] origin-left"
        aria-hidden
      />

      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/10 bg-void/90 shadow-[0_10px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <nav
          className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
          aria-label="Principal"
        >
          <Logo />

          <ul className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group relative font-condensed text-sm font-semibold uppercase tracking-[0.18em] text-bone/85 transition-colors hover:text-volt"
                >
                  {link.label}
                  <span
                    className="absolute -bottom-1.5 left-0 h-0.5 w-0 bg-volt transition-all duration-300 group-hover:w-full"
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <Magnetic>
              <a
                href={whatsappLink('Hola FullEnergy, quiero agendar mi valoración gratuita')}
                target="_blank"
                rel="noreferrer"
                className="btn-shine clip-tag hidden items-center gap-2 bg-volt px-5 py-2.5 font-condensed text-sm font-bold uppercase tracking-widest text-void transition-transform duration-300 hover:scale-[1.04] sm:inline-flex"
              >
                <Zap className="h-4 w-4 fill-void" aria-hidden />
                Empieza hoy
              </a>
            </Magnetic>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              className="grid h-11 w-11 place-items-center border border-white/20 text-bone transition-colors hover:border-volt hover:text-volt lg:hidden"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Menú móvil a pantalla completa */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[95] flex flex-col justify-center bg-graphite/98 px-8 backdrop-blur-2xl lg:hidden"
          >
            <div className="dot-grid-volt absolute right-0 top-0 h-56 w-56 opacity-40" aria-hidden />
            <ul className="space-y-2">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -32 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i + 0.1 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline gap-3 font-display text-5xl uppercase leading-tight text-bone transition-colors hover:text-volt"
                  >
                    <span className="font-condensed text-sm font-bold text-flame">0{i + 1}</span>
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              href={whatsappLink('Hola FullEnergy, quiero agendar mi valoración gratuita')}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="btn-shine clip-tag mt-10 inline-flex w-fit items-center gap-2 bg-volt px-7 py-3.5 font-condensed text-base font-bold uppercase tracking-widest text-void"
            >
              <Zap className="h-5 w-5 fill-void" aria-hidden /> Empieza hoy
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
