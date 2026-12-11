/**
 * Ilustraciones SVG propias de equipos de gimnasio (placeholder sin fondo).
 * Reemplazables por PNG con transparencia del material real.
 */
export type EquipmentKind = 'dumbbell' | 'plate' | 'barbell' | 'kettlebell' | 'bike' | 'machine';

const VOLT = '#FF3838';
const FLAME = '#FF3D2E';
const BONE = '#F4F4EF';

function Dumbbell() {
  return (
    <g>
      <rect x="18" y="94" width="164" height="12" rx="6" fill={BONE} opacity="0.9" />
      <rect x="30" y="52" width="16" height="96" rx="6" fill={VOLT} />
      <rect x="50" y="66" width="14" height="68" rx="6" fill={FLAME} />
      <rect x="67" y="78" width="12" height="44" rx="6" fill={BONE} opacity="0.85" />
      <rect x="121" y="78" width="12" height="44" rx="6" fill={BONE} opacity="0.85" />
      <rect x="136" y="66" width="14" height="68" rx="6" fill={FLAME} />
      <rect x="154" y="52" width="16" height="96" rx="6" fill={VOLT} />
    </g>
  );
}

function Plate() {
  return (
    <g>
      <circle cx="100" cy="100" r="78" fill="#1B1B1B" stroke={VOLT} strokeWidth="10" />
      <circle cx="100" cy="100" r="34" fill="none" stroke={FLAME} strokeWidth="8" />
      <circle cx="100" cy="100" r="12" fill={BONE} />
      {[0, 60, 120, 180, 240, 300].map((a) => {
        const rad = (a * Math.PI) / 180;
        return (
          <circle
            key={a}
            cx={100 + 56 * Math.cos(rad)}
            cy={100 + 56 * Math.sin(rad)}
            r="7"
            fill={VOLT}
            opacity="0.8"
          />
        );
      })}
    </g>
  );
}

function Barbell() {
  return (
    <g>
      <rect x="6" y="94" width="188" height="12" rx="6" fill={BONE} opacity="0.9" />
      <rect x="24" y="40" width="18" height="120" rx="7" fill={VOLT} />
      <rect x="46" y="56" width="15" height="88" rx="6" fill={FLAME} />
      <rect x="139" y="56" width="15" height="88" rx="6" fill={FLAME} />
      <rect x="158" y="40" width="18" height="120" rx="7" fill={VOLT} />
    </g>
  );
}

function Kettlebell() {
  return (
    <g>
      <path
        d="M70 78 C70 40 84 22 100 22 C116 22 130 40 130 78"
        fill="none"
        stroke={FLAME}
        strokeWidth="16"
        strokeLinecap="round"
      />
      <circle cx="100" cy="118" r="58" fill={VOLT} />
      <circle cx="100" cy="118" r="40" fill="#1B1B1B" />
      <text
        x="100"
        y="130"
        textAnchor="middle"
        fontSize="30"
        fontWeight="800"
        fill={VOLT}
        fontFamily="Oswald, sans-serif"
      >
        24
      </text>
    </g>
  );
}

function Bike() {
  return (
    <g stroke={BONE} strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="48" cy="146" r="32" stroke={VOLT} />
      <circle cx="158" cy="146" r="32" stroke={VOLT} />
      <path d="M48 146 L88 92 L122 92 L158 146 M88 92 L104 146 L158 146 M84 92 L104 146" stroke={FLAME} />
      <path d="M78 78 L98 78 M140 66 L158 84" />
      <circle cx="104" cy="146" r="14" fill={BONE} stroke="none" />
    </g>
  );
}

function Machine() {
  return (
    <g>
      <path d="M28 168 L172 168" stroke={BONE} strokeWidth="10" strokeLinecap="round" opacity="0.9" />
      <path d="M52 168 L52 84 L112 84" fill="none" stroke={VOLT} strokeWidth="11" strokeLinecap="round" />
      <rect x="92" y="30" width="52" height="70" rx="10" transform="rotate(18 118 65)" fill={FLAME} />
      <rect x="104" y="96" width="66" height="16" rx="8" fill={BONE} opacity="0.9" />
      <path
        d="M128 112 L158 146 L186 146"
        fill="none"
        stroke={BONE}
        strokeWidth="10"
        strokeLinecap="round"
        opacity="0.75"
      />
      <rect x="140" y="124" width="46" height="34" rx="7" transform="rotate(-24 163 141)" fill={VOLT} />
    </g>
  );
}

export default function EquipmentArt({ kind, className = '' }: { kind: EquipmentKind; className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-label={`Ilustración de ${kind}`}
      fill="none"
    >
      {kind === 'dumbbell' && <Dumbbell />}
      {kind === 'plate' && <Plate />}
      {kind === 'barbell' && <Barbell />}
      {kind === 'kettlebell' && <Kettlebell />}
      {kind === 'bike' && <Bike />}
      {kind === 'machine' && <Machine />}
    </svg>
  );
}
