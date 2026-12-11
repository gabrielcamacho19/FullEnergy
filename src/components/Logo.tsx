/**
 * Logo FullEnergy — recreación del monograma FE de la marca
 * (F roja + E blanca sobre negro, como en Instagram @fullenergy_col).
 * Reemplazar por el archivo oficial cuando se tenga.
 */
export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#inicio" className="group inline-flex items-center gap-2.5">
      <span className="sr-only">Ir al inicio. </span>
      <span
        className="relative grid h-11 w-12 shrink-0 -skew-x-12 place-items-center overflow-hidden border border-white/25 bg-void shadow-[0_0_22px_rgba(255,56,56,0.35)] transition-transform duration-300 group-hover:scale-105"
        aria-hidden
      >
        <span className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#FF3838] to-[#8F0000]" />
        <span className="skew-x-12 font-display leading-none">
          <span className="text-[1.75rem] text-[#FF3838] drop-shadow-[2px_2px_0_rgba(0,0,0,0.6)]">F</span>
          <span className="-ml-0.5 inline-block translate-y-[3px] text-[1.45rem] text-bone">E</span>
        </span>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.65rem] tracking-wide text-bone">
            FULL<span className="text-volt">ENERGY</span>
          </span>
          <span className="mt-0.5 hidden font-condensed text-[0.52rem] font-bold uppercase tracking-[0.42em] text-smoke sm:block">
            Desafía tus límites
          </span>
        </span>
      )}
    </a>
  );
}
