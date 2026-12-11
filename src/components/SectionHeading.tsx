import Reveal from './Reveal';

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: 'left' | 'center';
};

export default function SectionHeading({ eyebrow, title, description, align = 'left' }: Props) {
  const centered = align === 'center';
  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <Reveal>
        <span
          className={`clip-tag inline-block bg-volt px-4 py-1.5 font-condensed text-[0.7rem] font-bold uppercase tracking-[0.25em] text-void ${centered ? '' : '-rotate-1'}`}
        >
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-4 font-display text-5xl uppercase leading-[0.92] tracking-wide text-bone sm:text-6xl lg:text-7xl">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p
            className={`mt-5 text-base leading-relaxed text-smoke sm:text-lg ${centered ? 'mx-auto' : ''} max-w-2xl`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
