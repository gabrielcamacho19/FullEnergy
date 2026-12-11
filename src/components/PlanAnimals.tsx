/**
 * Mascotas de los planes FullEnergy (águila, león y tiburón),
 * recreadas en SVG plano a partir del arte oficial de Instagram.
 * Reemplazar por los PNG oficiales con fondo transparente cuando se tengan.
 */
export type AnimalKind = 'eagle' | 'lion' | 'shark';

function Eagle() {
  return (
    <g>
      {/* Plumaje inferior oscuro */}
      <path
        d="M58 116 L46 154 L72 138 L82 158 L100 140 L118 158 L128 138 L154 154 L142 116 Z"
        fill="#151515"
      />
      <path d="M68 122 L60 148 L82 134 L100 150 L118 134 L140 148 L132 122 Z" fill="#8F0000" opacity="0.9" />
      {/* Cabeza blanca angular */}
      <path
        d="M100 10 L148 26 C158 48 157 66 149 82 L172 90 L148 104 L156 122 L128 118 L128 134 L72 134 L72 118 L44 122 L52 104 L28 90 L51 82 C43 66 42 48 52 26 Z"
        fill="#F4F4EF"
      />
      {/* Sombra de plumas del cuello */}
      <path d="M64 106 C80 120 120 120 136 106 L128 122 L100 122 L72 122 Z" fill="#C9C9C4" />
      <path
        d="M78 112 L74 126 M100 114 L100 128 M122 112 L126 126"
        stroke="#9A9A94"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Pico amarillo ganchudo */}
      <path d="M52 56 L6 76 C18 90 32 98 48 98 L40 112 L66 104 C56 90 50 72 52 56 Z" fill="#FFB300" />
      <path d="M48 98 L28 104 L52 112 Z" fill="#E69500" />
      <path
        d="M52 56 C44 64 42 74 46 84"
        stroke="#D97E00"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      {/* Ceja furiosa y ojo */}
      <path d="M56 40 L104 54 L58 64 L52 48 Z" fill="#0A0A0A" />
      <circle cx="76" cy="68" r="8" fill="#0A0A0A" />
      <circle cx="76" cy="68" r="3" fill="#FF3838" />
      <circle cx="79" cy="64.5" r="2.6" fill="#F4F4EF" />
    </g>
  );
}

function manePoints(cx: number, cy: number) {
  const pts: string[] = [];
  const spikes = 20;
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? 92 : 66;
    const a = (i / (spikes * 2)) * Math.PI * 2;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
}

function Lion() {
  return (
    <g>
      <polygon points={manePoints(100, 100)} fill="#F97316" stroke="#C2510A" strokeWidth="3" />
      <polygon
        points={manePoints(100, 100)}
        fill="#EA580C"
        opacity="0.55"
        transform="translate(100 100) scale(0.86) translate(-100 -100)"
      />
      <circle cx="64" cy="62" r="13" fill="#F97316" />
      <circle cx="136" cy="62" r="13" fill="#F97316" />
      <circle cx="100" cy="100" r="52" fill="#FFC46B" />
      <ellipse cx="100" cy="122" rx="30" ry="24" fill="#FFE3B3" />
      <path d="M86 104 L114 104 L100 120 Z" fill="#B3001B" />
      <path
        d="M100 120 L100 132 M100 132 C94 142 84 142 80 134 M100 132 C106 142 116 142 120 134"
        stroke="#7A2E0E"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="80" cy="88" r="6" fill="#0A0A0A" />
      <circle cx="120" cy="88" r="6" fill="#0A0A0A" />
      <path d="M66 76 L92 82 M134 76 L108 82" stroke="#7A2E0E" strokeWidth="5" strokeLinecap="round" />
      <path d="M84 140 L90 152 L96 140 Z M104 140 L110 152 L116 140 Z" fill="#FFFFFF" />
    </g>
  );
}

function Shark() {
  return (
    <g>
      {/* Aleta dorsal */}
      <path d="M88 34 L112 6 L118 40 Z" fill="#1B7FA8" />
      {/* Cola */}
      <path d="M168 84 L196 58 L190 92 L196 124 L166 104 Z" fill="#1B7FA8" />
      {/* Cuerpo */}
      <path
        d="M14 78 C30 38 84 18 128 30 C152 37 166 54 170 78 C166 104 148 126 118 136 C76 150 28 128 14 96 C9 86 10 85 14 78 Z"
        fill="#2D9CDB"
      />
      {/* Barriga */}
      <path d="M26 100 C52 128 104 138 140 122 C112 148 44 140 26 100 Z" fill="#EAF6FC" />
      {/* Aleta pectoral */}
      <path d="M86 118 L64 148 L104 138 Z" fill="#1B7FA8" />
      {/* Boca con dientes */}
      <path d="M16 92 C34 106 58 110 78 104 L74 120 C52 124 28 112 16 92 Z" fill="#7A0E14" />
      <path
        d="M26 98 L32 108 L38 100 L44 110 L50 102 L56 112 L62 104 L68 112 L74 104 L72 116 L30 112 Z"
        fill="#FFFFFF"
      />
      {/* Ojo furioso */}
      <path d="M30 58 L58 64 L32 72 Z" fill="#0A2E40" />
      <circle cx="44" cy="72" r="7" fill="#0A0A0A" />
      <circle cx="46.5" cy="69.5" r="2.4" fill="#FFFFFF" />
      {/* Branquias */}
      <path
        d="M84 60 C78 78 78 96 84 112 M98 58 C92 78 92 98 98 114"
        stroke="#1B7FA8"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
      {/* Hocico */}
      <ellipse cx="22" cy="86" rx="6" ry="4" fill="#1B7FA8" opacity="0.8" />
    </g>
  );
}

export default function PlanAnimals({ animal, className = '' }: { animal: AnimalKind; className?: string }) {
  return (
    <svg
      viewBox="0 0 200 165"
      className={className}
      role="img"
      aria-label={`Mascota del plan: ${animal}`}
      fill="none"
    >
      {animal === 'eagle' && <Eagle />}
      {animal === 'lion' && <Lion />}
      {animal === 'shark' && <Shark />}
    </svg>
  );
}
