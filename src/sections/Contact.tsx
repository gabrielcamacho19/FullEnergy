import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Clock3, Loader2, MapPin, MessageCircle, Send } from 'lucide-react';
import { InstagramIcon } from '../components/BrandIcons';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { CONTACT_INFO, INSTAGRAM_HANDLE, INSTAGRAM_URL, whatsappLink } from '../data/content';

const schema = z.object({
  nombre: z.string().trim().min(2, 'Cuéntanos tu nombre (mín. 2 letras)'),
  telefono: z
    .string()
    .trim()
    .regex(/^[+0-9\s\-()]{8,18}$/, 'Ingresa un teléfono válido, ej: 300 123 4567'),
  email: z.string().trim().pipe(z.email('Ingresa un correo válido, ej: tu@correo.com')),
  objetivo: z.string().min(1, 'Elige tu objetivo'),
  mensaje: z.string().trim().min(10, 'Cuéntanos un poco más (mín. 10 caracteres)'),
});

type FormValues = z.infer<typeof schema>;

const inputCls =
  'mt-2 w-full border border-white/20 bg-panel px-4 py-3.5 text-bone placeholder:text-smoke/70 transition-colors focus:border-volt focus:outline-none';
const labelCls = 'font-condensed text-sm font-bold uppercase tracking-widest text-bone/90';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema), mode: 'onBlur' });

  const onSubmit = (_values: FormValues) => {
    setSending(true);
    // Simulación de envío: conectar aquí el endpoint real cuando exista backend.
    window.setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 1000);
  };

  return (
    <section
      id="contacto"
      className="relative scroll-mt-20 overflow-hidden bg-void py-24 sm:py-32"
      aria-label="Contacto"
    >
      <span
        className="text-outline pointer-events-none absolute right-0 top-6 select-none font-display text-[6rem] leading-none opacity-40 lg:text-[9rem]"
        aria-hidden
      >
        HABLEMOS
      </span>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contacto"
          title={
            <>
              Agenda tu valoración
              <br />
              <span className="text-energy-grad">gratuita hoy</span>
            </>
          }
          description="Déjanos tus datos y te escribimos para agendar tu primera sesión acompañada. O directo por WhatsApp: respondemos el mismo día."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Información */}
          <div className="space-y-5">
            <Reveal>
              <address className="flex gap-4 border border-white/12 bg-graphite p-6 not-italic">
                <span className="grid h-12 w-12 shrink-0 place-items-center bg-volt text-void">
                  <MapPin className="h-6 w-6" aria-hidden />
                </span>
                <span>
                  <span className="font-condensed text-sm font-bold uppercase tracking-widest text-smoke">
                    Dirección
                  </span>
                  <span className="mt-1 block text-lg font-medium text-bone">{CONTACT_INFO.address}</span>
                  <span className="mt-1 block text-sm text-smoke">
                    Bogotá, Colombia · Escríbenos antes de venir y te indicamos cómo llegar
                  </span>
                </span>
              </address>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="flex gap-4 border border-white/12 bg-graphite p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center bg-flame text-white">
                  <Clock3 className="h-6 w-6" aria-hidden />
                </span>
                <span>
                  <span className="font-condensed text-sm font-bold uppercase tracking-widest text-smoke">
                    Horario
                  </span>
                  <span className="mt-1 block text-lg font-medium leading-snug text-bone">
                    {CONTACT_INFO.hours}
                  </span>
                  <span className="mt-1 block text-sm text-smoke">
                    Sábado · 7:00–10:00 a.m. (clases grupales) · Domingo cerrado
                  </span>
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="grid gap-5 sm:grid-cols-2">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 border border-white/12 bg-graphite p-6 transition-all duration-300 hover:-translate-y-1 hover:border-volt"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center border border-bone/30 transition-all group-hover:border-volt group-hover:bg-volt group-hover:text-void">
                    <InstagramIcon className="h-6 w-6" />
                  </span>
                  <span>
                    <span className="font-condensed text-sm font-bold uppercase tracking-widest text-smoke">
                      Instagram
                    </span>
                    <span className="block font-semibold text-bone group-hover:text-volt">
                      {INSTAGRAM_HANDLE}
                    </span>
                  </span>
                </a>
                <a
                  href={whatsappLink('Hola FullEnergy, quiero agendar mi valoración gratuita')}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 border border-white/12 bg-graphite p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#25D366]"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center bg-[#25D366] text-white transition-transform group-hover:scale-110">
                    <MessageCircle className="h-6 w-6 fill-white" aria-hidden />
                  </span>
                  <span>
                    <span className="font-condensed text-sm font-bold uppercase tracking-widest text-smoke">
                      WhatsApp
                    </span>
                    <span className="block font-semibold text-bone">Escríbenos ahora</span>
                  </span>
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.22}>
              <p className="border-l-4 border-volt bg-volt/5 p-6 text-base leading-relaxed text-bone/90">
                Tu primera valoración no tiene costo ni compromiso: medimos, conversamos y te mostramos cómo
                sería tu plan acompañado.
              </p>
            </Reveal>
          </div>

          {/* Formulario */}
          <Reveal delay={0.1}>
            <div className="relative border border-white/12 bg-graphite p-7 sm:p-9">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="ok"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex min-h-[420px] flex-col items-center justify-center text-center"
                    role="status"
                  >
                    <motion.span
                      initial={{ scale: 0, rotate: -30 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 13, delay: 0.1 }}
                      className="grid h-20 w-20 place-items-center rounded-full bg-volt/15 text-volt"
                    >
                      <CheckCircle2 className="h-12 w-12" aria-hidden />
                    </motion.span>
                    <h3 className="mt-6 font-display text-4xl uppercase text-bone">
                      ¡Ya tienes tu cupo en la conversación!
                    </h3>
                    <p className="mt-3 max-w-md leading-relaxed text-smoke">
                      Recibimos tus datos. Te escribiremos muy pronto para agendar tu valoración gratuita.
                      <span className="mt-1 block text-xs">
                        (Envío simulado: esta demo no tiene backend.)
                      </span>
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        reset();
                      }}
                      className="clip-tag mt-8 border-2 border-volt px-6 py-3 font-condensed text-sm font-bold uppercase tracking-widest text-volt transition-colors hover:bg-volt hover:text-void"
                    >
                      Enviar otro mensaje
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    exit={{ opacity: 0, y: -12 }}
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    aria-label="Formulario de contacto"
                  >
                    <h3 className="font-display text-3xl uppercase text-bone">Déjanos tus datos</h3>
                    <div className="mt-6 grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="f-nombre" className={labelCls}>
                          Nombre *
                        </label>
                        <input
                          id="f-nombre"
                          {...register('nombre')}
                          placeholder="Tu nombre"
                          aria-invalid={!!errors.nombre}
                          aria-describedby={errors.nombre ? 'e-nombre' : undefined}
                          className={inputCls}
                        />
                        {errors.nombre && (
                          <p id="e-nombre" role="alert" className="mt-1.5 text-sm text-flame">
                            {errors.nombre.message}
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="f-telefono" className={labelCls}>
                          WhatsApp *
                        </label>
                        <input
                          id="f-telefono"
                          {...register('telefono')}
                          type="tel"
                          placeholder="300 123 4567"
                          aria-invalid={!!errors.telefono}
                          aria-describedby={errors.telefono ? 'e-telefono' : undefined}
                          className={inputCls}
                        />
                        {errors.telefono && (
                          <p id="e-telefono" role="alert" className="mt-1.5 text-sm text-flame">
                            {errors.telefono.message}
                          </p>
                        )}
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="f-email" className={labelCls}>
                          Correo electrónico *
                        </label>
                        <input
                          id="f-email"
                          {...register('email')}
                          type="email"
                          placeholder="tu@correo.com"
                          aria-invalid={!!errors.email}
                          aria-describedby={errors.email ? 'e-email' : undefined}
                          className={inputCls}
                        />
                        {errors.email && (
                          <p id="e-email" role="alert" className="mt-1.5 text-sm text-flame">
                            {errors.email.message}
                          </p>
                        )}
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="f-objetivo" className={labelCls}>
                          Tu objetivo *
                        </label>
                        <select
                          id="f-objetivo"
                          {...register('objetivo')}
                          aria-invalid={!!errors.objetivo}
                          aria-describedby={errors.objetivo ? 'e-objetivo' : undefined}
                          className={inputCls}
                          defaultValue=""
                        >
                          <option value="" disabled>
                            Elige lo que quieres lograr…
                          </option>
                          <option>Perder grasa</option>
                          <option>Ganar músculo</option>
                          <option>Ganar fuerza</option>
                          <option>Sentirme con más energía</option>
                          <option>Entrenar acompañado desde cero</option>
                        </select>
                        {errors.objetivo && (
                          <p id="e-objetivo" role="alert" className="mt-1.5 text-sm text-flame">
                            {errors.objetivo.message}
                          </p>
                        )}
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="f-mensaje" className={labelCls}>
                          Mensaje *
                        </label>
                        <textarea
                          id="f-mensaje"
                          {...register('mensaje')}
                          rows={4}
                          placeholder="Cuéntanos tu horario ideal, tu experiencia entrenando, tus preguntas…"
                          aria-invalid={!!errors.mensaje}
                          aria-describedby={errors.mensaje ? 'e-mensaje' : undefined}
                          className={`${inputCls} resize-none`}
                        />
                        {errors.mensaje && (
                          <p id="e-mensaje" role="alert" className="mt-1.5 text-sm text-flame">
                            {errors.mensaje.message}
                          </p>
                        )}
                      </div>
                    </div>
                    <button
                      type="submit"
                      disabled={sending}
                      className="btn-shine clip-tag mt-7 inline-flex w-full items-center justify-center gap-2 bg-volt px-6 py-4 font-condensed text-base font-bold uppercase tracking-widest text-void transition-all duration-300 hover:scale-[1.01] disabled:cursor-wait disabled:opacity-70"
                    >
                      {sending ? (
                        <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
                      ) : (
                        <Send className="h-5 w-5" aria-hidden />
                      )}
                      {sending ? 'Enviando…' : 'Quiero mi valoración gratuita'}
                    </button>
                    <p className="mt-3 text-center text-xs text-smoke">
                      Sin spam. Solo te escribimos para agendar tu sesión.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        {/* Mapa embebido */}
        <Reveal className="mt-12">
          <div className="relative overflow-hidden border border-white/12">
            <iframe
              title="Mapa: ubicación de FullEnergy, Calle 160 #58C-18, Bogotá"
              src={`https://www.google.com/maps?q=${CONTACT_INFO.mapQuery}&output=embed`}
              className="h-[340px] w-full [filter:grayscale(1)_invert(0.92)_contrast(0.9)]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <span className="clip-tag absolute left-4 top-4 bg-void/85 px-4 py-2 font-condensed text-xs font-bold uppercase tracking-widest text-volt backdrop-blur">
              <MapPin className="mr-1.5 inline h-4 w-4" aria-hidden /> {CONTACT_INFO.address}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
