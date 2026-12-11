import { InstagramIcon } from '../components/BrandIcons';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import { INSTAGRAM_HANDLE, TEAM } from '../data/content';

export default function Team() {
  return (
    <section
      id="equipo"
      className="relative scroll-mt-20 overflow-hidden bg-graphite py-24 sm:py-32"
      aria-label="Equipo de entrenadores"
    >
      <span
        className="text-outline pointer-events-none absolute right-0 top-10 select-none font-display text-[7rem] leading-none opacity-40 lg:text-[10rem]"
        aria-hidden
      >
        COACHES
      </span>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Equipo FullEnergy"
          title={
            <>
              Tus entrenadores,
              <br />
              <span className="text-volt">tu esquina</span>
            </>
          }
          description="Entrenadores certificados que conocen tu nombre, tu plan y tu progreso. Conócelos antes de tu primera sesión."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {TEAM.map((member, i) => (
            <Reveal key={member.name} delay={i * 0.09}>
              <article
                className="group relative h-[430px] overflow-hidden border border-white/10 bg-void"
                aria-label={`${member.name}, ${member.specialty}`}
              >
                <img
                  src={member.photo}
                  alt={`Retrato de ${member.name}, entrenador de FullEnergy`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover grayscale-[0.65] transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-void via-void/25 to-transparent"
                  aria-hidden
                />
                <span className="clip-tag absolute left-4 top-4 bg-volt px-3 py-1 font-condensed text-[0.65rem] font-bold uppercase tracking-widest text-void opacity-0 transition-all duration-500 group-hover:opacity-100">
                  {member.specialty}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display text-[1.7rem] uppercase leading-[0.95] text-bone">
                    {member.name}
                  </h3>
                  <p className="mt-1 font-condensed text-xs font-bold uppercase tracking-[0.22em] text-flame">
                    {member.specialty}
                  </p>
                  <div className="grid grid-rows-[0fr] transition-all duration-500 ease-out group-hover:grid-rows-[1fr]">
                    <p className="overflow-hidden pt-0 text-sm leading-relaxed text-bone/85 opacity-0 transition-all duration-500 group-hover:pt-3 group-hover:opacity-100">
                      {member.bio}
                    </p>
                  </div>
                  <a
                    href={member.instagram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Instagram de ${member.name} en ${INSTAGRAM_HANDLE}`}
                    className="mt-4 inline-flex items-center gap-2 font-condensed text-xs font-bold uppercase tracking-widest text-bone/80 transition-colors hover:text-volt"
                  >
                    <span className="grid h-9 w-9 place-items-center border border-bone/30 transition-all group-hover:border-volt group-hover:bg-volt group-hover:text-void">
                      <InstagramIcon className="h-5 w-5" />
                    </span>
                    {INSTAGRAM_HANDLE}
                  </a>
                </div>
                <span
                  className="energy-grad absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                  aria-hidden
                />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
