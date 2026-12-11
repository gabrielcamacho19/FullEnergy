import { Zap } from 'lucide-react';

type Props = {
  items: string[];
  reverse?: boolean;
  variant?: 'solid' | 'outline';
  className?: string;
};

export default function Marquee({ items, reverse = false, variant = 'solid', className = '' }: Props) {
  const row = (hidden: boolean) => (
    <div aria-hidden={hidden} className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <span key={i} className="flex items-center">
          <span
            className={`whitespace-nowrap px-6 font-display text-5xl uppercase leading-none sm:text-7xl lg:text-8xl ${
              variant === 'outline' ? 'text-outline' : 'text-bone'
            }`}
          >
            {item}
          </span>
          <Zap className="h-8 w-8 shrink-0 fill-volt text-volt sm:h-10 sm:w-10" aria-hidden />
        </span>
      ))}
    </div>
  );

  return (
    <div className={`relative overflow-hidden py-6 ${className}`} aria-label={items.join(' · ')}>
      <div className={`flex w-max ${reverse ? 'animate-marquee-rev' : 'animate-marquee'}`}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
