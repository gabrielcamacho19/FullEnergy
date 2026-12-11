import { MessageCircle, Zap } from 'lucide-react';
import { FacebookIcon, InstagramIcon, YoutubeIcon } from '../components/BrandIcons';
import Logo from '../components/Logo';
import {
  CONTACT_INFO,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  NAV_LINKS,
  SERVICES,
  whatsappLink,
} from '../data/content';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative overflow-hidden border-t border-white/10 bg-graphite"
      aria-label="Pie de página"
    >
      <div className="energy-grad h-1 w-full" aria-hidden />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs leading-relaxed text-smoke">
              No entrenes solo. Entrenamiento acompañado, comunidad y energía en cada repetición.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                aria-label={`Instagram ${INSTAGRAM_HANDLE}`}
                className="grid h-11 w-11 place-items-center border border-white/20 text-bone transition-all hover:-translate-y-1 hover:border-volt hover:bg-volt hover:text-void"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp de FullEnergy"
                className="grid h-11 w-11 place-items-center border border-white/20 text-bone transition-all hover:-translate-y-1 hover:border-[#25D366] hover:bg-[#25D366] hover:text-white"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook de FullEnergy"
                className="grid h-11 w-11 place-items-center border border-white/20 text-bone transition-all hover:-translate-y-1 hover:border-volt hover:bg-volt hover:text-void"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube de FullEnergy"
                className="grid h-11 w-11 place-items-center border border-white/20 text-bone transition-all hover:-translate-y-1 hover:border-volt hover:bg-volt hover:text-void"
              >
                <YoutubeIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          <nav aria-label="Enlaces del sitio">
            <h3 className="font-condensed text-sm font-bold uppercase tracking-[0.25em] text-volt">
              Explora
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-smoke transition-colors hover:text-volt">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#horarios" className="text-smoke transition-colors hover:text-volt">
                  Horarios
                </a>
              </li>
              <li>
                <a href="#calculadora" className="text-smoke transition-colors hover:text-volt">
                  Calculadora IMC
                </a>
              </li>
              <li>
                <a href="#faq" className="text-smoke transition-colors hover:text-volt">
                  Preguntas frecuentes
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Servicios">
            <h3 className="font-condensed text-sm font-bold uppercase tracking-[0.25em] text-volt">
              Servicios
            </h3>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((s) => (
                <li key={s.title}>
                  <a href="#servicios" className="text-smoke transition-colors hover:text-volt">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-condensed text-sm font-bold uppercase tracking-[0.25em] text-volt">
              Visítanos
            </h3>
            <address className="mt-5 space-y-3 text-sm leading-relaxed text-smoke not-italic">
              <p>{CONTACT_INFO.address}</p>
              <p>{CONTACT_INFO.hours}</p>
              <p>Sábado · 7:00–10:00 a.m. (clases grupales) · Domingo cerrado</p>
            </address>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block font-semibold text-bone transition-colors hover:text-volt"
            >
              {INSTAGRAM_HANDLE}
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-smoke sm:flex-row">
          <p>© {year} FullEnergy · Todos los derechos reservados</p>
          <p className="flex items-center gap-1.5">
            Hecho con <Zap className="h-4 w-4 fill-volt text-volt" aria-hidden /> en Bogotá
          </p>
        </div>
      </div>

      <div
        className="text-outline pointer-events-none select-none text-center font-display text-[18vw] leading-[0.75] opacity-30"
        aria-hidden
      >
        FULLENERGY
      </div>
    </footer>
  );
}
