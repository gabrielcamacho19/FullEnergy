/**
 * ─────────────────────────────────────────────────────────────
 *  CONTENIDO CENTRAL DE FULLENERGY
 *  Edita aquí textos, precios, fotos y videos sin tocar componentes.
 *  ⚠ REEMPLAZAR por el material real del gimnasio antes de publicar.
 * ─────────────────────────────────────────────────────────────
 */

// Número real publicado en el Instagram @fullenergy_col (post "Horarios Full Energy")
export const WHATSAPP_NUMBER = '573124933736';
export const WHATSAPP_DISPLAY = '+57 312 493 3736';
export const whatsappLink = (msg = 'Hola FullEnergy, quiero agendar mi clase de cortesía gratis') =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

export const INSTAGRAM_URL = 'https://www.instagram.com/fullenergy_col/';
export const INSTAGRAM_HANDLE = '@fullenergy_col';
export const TAGLINE = 'Desafía tus límites';

export const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Entrenamiento', href: '#entrenamiento' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Planes', href: '#planes' },
  { label: 'Equipo', href: '#equipo' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Contacto', href: '#contacto' },
];

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

export const IMAGES = {
  heroPoster: u('1534438327276-14e5300c3a48', 1920),
  coachAssist: u('1574680178050-55c6a6a96e0a', 1600),
  coachStretch: u('1581009146145-b5ef050c2e1e', 1400),
  gymDark: u('1571902943202-507ec2618e8f', 1600),
  transformation: u('1526506118085-60ce8714f8c5', 1200),
};

export const VIDEOS = {
  hero: 'https://videos.pexels.com/video-files/4745804/4745804-hd_1920_1080_25fps.mp4',
  musculacion: 'https://videos.pexels.com/video-files/4745804/4745804-hd_1920_1080_25fps.mp4',
  funcional: 'https://videos.pexels.com/video-files/6390166/6390166-hd_1920_1080_25fps.mp4',
  cardio: 'https://videos.pexels.com/video-files/5499054/5499054-hd_1920_1080_25fps.mp4',
  spinning: 'https://videos.pexels.com/video-files/4065567/4065567-hd_1920_1080_30fps.mp4',
  personalizado: 'https://videos.pexels.com/video-files/3209802/3209802-hd_1920_1080_25fps.mp4',
  perdidaGrasa: 'https://videos.pexels.com/video-files/6892968/6892968-hd_1920_1080_25fps.mp4',
  hipertrofia: 'https://videos.pexels.com/video-files/6509730/6509730-hd_1920_1080_30fps.mp4',
};

export const COUNTERS = [
  { value: 2488, suffix: '', label: 'Seguidores en Instagram' },
  { value: 1200, suffix: '+', label: 'Miembros activos' },
  { value: 18, suffix: '', label: 'Entrenadores certificados' },
  { value: 40, suffix: '+', label: 'Clases grupales al mes' },
];

/* Zonas del scrollytelling (sección pinned con GSAP) */
export const ZONES = [
  {
    id: 'peso-libre',
    name: 'Peso libre',
    title: 'Mancuernas, discos y barras',
    text: 'Zona de fuerza bruta: racks completos, discos desde 1 kg y barras olímpicas. Tu entrenador te corrige la técnica desde la primera repetición.',
    stat: 'Hasta 60 kg por mancuerna',
  },
  {
    id: 'maquinas',
    name: 'Máquinas',
    title: 'Máquinas guiadas paso a paso',
    text: 'Prensa, poleas, jalón y pecho: cada máquina con su ruta de ajuste. Pide la revisión de tu entrenador y entrena con la postura perfecta.',
    stat: '+25 estaciones de fuerza',
  },
  {
    id: 'cardio',
    name: 'Cardio',
    title: 'Cardio que sí quema',
    text: 'Caminadoras, elípticas y bicicletas frente a pantallas. Rutinas por intervalos diseñadas para quemar grasa sin aburrirte.',
    stat: 'Zonas de frecuencia cardíaca',
  },
  {
    id: 'funcional',
    name: 'Funcional',
    title: 'Funcional y HIIT en grupo',
    text: 'Kettlebells, cuerdas de batalla, trineos y cajas. Entrena en comunidad: nadie te deja solo cuando las piernas ya no dan.',
    stat: 'Clases grupales a diario',
  },
];

/* Pasos del entrenamiento acompañado */
export const STEPS = [
  {
    title: 'Valoración inicial',
    text: 'Medimos peso, composición, movilidad y técnica. Sin adivinar: sabemos desde dónde partes.',
    detail: '30 min · Sin costo en tu primera visita',
  },
  {
    title: 'Plan personalizado',
    text: 'Tu rutina y tu plan de alimentación se construyen para tu cuerpo y tu objetivo, no para “todos”.',
    detail: 'Rutina ajustada cada 4 semanas',
  },
  {
    title: 'Entrenador a tu lado',
    text: 'En cada sesión un entrenador revisa tu postura, corrige tu técnica y te exige un poco más.',
    detail: 'Corrección de técnica en vivo',
  },
  {
    title: 'Seguimiento y resultados',
    text: 'Revaloraciones periódicas, registro de progreso y ajustes. Ves los números cambiar semana a semana.',
    detail: 'Reporte mensual de progreso',
  },
];

export const COMPARISON = {
  solo: [
    'Entrenas copiando rutinas de internet',
    'Nadie corrige tu postura (ni tus lesiones)',
    'Sin plan de alimentación ni seguimiento',
    'Vas 2 semanas y abandonas',
    'Entrenas solo, sin comunidad',
  ],
  fullenergy: [
    'Rutina diseñada para ti, desde tu valoración',
    'Entrenador corrigiendo cada repetición',
    'Plan, seguimiento y revaloraciones mes a mes',
    'Comunidad que te espera y te empuja',
    'Resultados medibles desde el primer mes',
  ],
};

export const SERVICES = [
  {
    title: 'Musculación',
    desc: 'Fuerza guiada en peso libre y máquinas, con progresión de cargas supervisada.',
    tag: 'Fuerza',
    video: VIDEOS.musculacion,
    poster: u('1526506118085-60ce8714f8c5', 1200),
    meta: 'Lun–Jue · 5–10 a.m. / 4–9 p.m.',
  },
  {
    title: 'Entrenamiento funcional',
    desc: 'Cuerdas, kettlebells y trineos: potencia, agilidad y resistencia en cada circuito.',
    tag: 'HIIT',
    video: VIDEOS.funcional,
    poster: u('1518611012118-696072aa579a', 1200),
    meta: 'Clases grupales · 6:00 a.m. y 6:00 p.m.',
  },
  {
    title: 'Cardio',
    desc: 'Intervalos en caminadora y elíptica con zonas de FC para quemar grasa de verdad.',
    tag: 'Resistencia',
    video: VIDEOS.cardio,
    poster: u('1538805060514-97d9cc17730c', 1200),
    meta: 'En horario de apertura · Zona cardio',
  },
  {
    title: 'Spinning',
    desc: 'Sesiones indoor de ciclismo con música y ritmo de grupo. Sube, pedalea, repite.',
    tag: 'Grupo',
    video: VIDEOS.spinning,
    poster: u('1558618666-fcd25c85cd64', 1200),
    meta: 'Lun–Vie · 7:00 a.m. y 7:00 p.m.',
  },
  {
    title: 'Entrenamiento semi-personalizado',
    desc: 'El modelo FullEnergy: tu plan a tu medida, con entrenador revisando tu técnica en cada sesión.',
    tag: 'Semi-personalizado',
    video: VIDEOS.personalizado,
    poster: IMAGES.coachAssist,
    meta: 'Incluido en todos los planes · Agenda por CrossHero',
  },
  {
    title: 'Pérdida de grasa',
    desc: 'Circuito metabólico + plan nutricional + seguimiento quincenal de medidas.',
    tag: 'Transformación',
    video: VIDEOS.perdidaGrasa,
    poster: u('1517836357463-d25dfeac3438', 1200),
    meta: 'Programa de 12 semanas',
  },
  {
    title: 'Hipertrofia',
    desc: 'Volumen, progresión y técnica para ganar masa muscular con método, no al azar.',
    tag: 'Músculo',
    video: VIDEOS.hipertrofia,
    poster: u('1583454110551-21f2fa2afe61', 1200),
    meta: 'Plan de fuerza · 4–5 días/semana',
  },
];

export const GALLERY = [
  {
    src: u('1534438327276-14e5300c3a48', 1400),
    alt: 'Zona de peso libre con rack de mancuernas',
    label: 'Peso libre',
  },
  { src: u('1540497077202-7c8a3999166f', 1400), alt: 'Salón de máquinas de fuerza', label: 'Máquinas' },
  {
    src: u('1599058917212-d750089bc07e', 1400),
    alt: 'Entrenador levantando barra en zona de fuerza',
    label: 'Fuerza',
  },
  {
    src: u('1571902943202-507ec2618e8f', 1400),
    alt: 'Miembro entrenando en ambiente oscuro con luz neón',
    label: 'Entreno real',
  },
  {
    src: u('1518611012118-696072aa579a', 1400),
    alt: 'Entrenamiento funcional de alta intensidad',
    label: 'Funcional',
  },
  { src: u('1605296867304-46d5465a13f1', 1400), alt: 'Peso muerto con barra olímpica', label: 'Peso muerto' },
  { src: u('1532029837206-abbe2b7620e3', 1400), alt: 'Zona de estiramiento y movilidad', label: 'Movilidad' },
  {
    src: IMAGES.coachAssist,
    alt: 'Miembro entrenando con barra con acompañamiento del entrenador',
    label: 'Acompañamiento',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Mariana G.',
    role: 'Perdió 9 kg en 4 meses',
    text: 'Llevaba años entrenando sola sin ver cambios. En FullEnergy me hicieron valoración, me armaron el plan y mi entrenadora revisa mi técnica en cada sesión. Por fin progreso cada semana.',
    stars: 5,
  },
  {
    name: 'Diego R.',
    role: 'Subió 4 kg de músculo',
    text: 'Aquí nadie te deja hacer el ejercicio mal. El entrenador está pendiente de tu postura y te sube la carga cuando ya puedes. La comunidad de las 6 p.m. es otra cosa.',
    stars: 5,
  },
  {
    name: 'Camila T.',
    role: 'Miembro desde hace 2 años',
    text: 'Lo mejor es el seguimiento: cada mes me revaloran y ajustan mi rutina. No es un gimnasio donde te abandonan a tu suerte, es un equipo que entrena contigo.',
    stars: 5,
  },
  {
    name: 'Andrés P.',
    role: 'Volvió a entrenar tras una lesión',
    text: 'Después de mi lesión de rodilla no sabía ni por dónde empezar. Me valoraron, adaptaron todo y hoy entreno más fuerte que antes, sin dolor.',
    stars: 5,
  },
];

export type Plan = {
  name: string;
  animal: 'eagle' | 'lion' | 'shark';
  animalLabel: string;
  price: number;
  periodLabel: string;
  months: number;
  badge?: string;
  features: string[];
  featured?: boolean;
  cta: string;
};

/**
 * Planes reales publicados en Instagram (@fullenergy_col, post "Ponte en forma"):
 * los tres incluyen exactamente los mismos beneficios; cambia la duración.
 */
export const PLAN_FEATURES = [
  'Entrenamiento semi-personalizado',
  'Acceso a clases grupales',
  'Valoración física',
  'Guía básica de alimentación',
  'Trabajo de fuerza y resistencia',
  '3 invitados al mes',
  'Diario de entrenamiento',
];

export const PLANS: Plan[] = [
  {
    name: 'Eagle',
    animal: 'eagle',
    animalLabel: 'Águila',
    price: 185000,
    periodLabel: 'Mensualidad',
    months: 1,
    cta: 'Elegir Eagle',
    features: PLAN_FEATURES,
  },
  {
    name: 'Lion',
    animal: 'lion',
    animalLabel: 'León',
    price: 520000,
    periodLabel: '3 meses',
    months: 3,
    badge: 'El favorito',
    featured: true,
    cta: 'Elegir Lion',
    features: PLAN_FEATURES,
  },
  {
    name: 'Shark',
    animal: 'shark',
    animalLabel: 'Tiburón',
    price: 990000,
    periodLabel: '6 meses',
    months: 6,
    badge: 'Mejor valor por mes',
    cta: 'Elegir Shark',
    features: PLAN_FEATURES,
  },
];

export const TEAM = [
  {
    name: 'Carlos “El Toro” Mendoza',
    specialty: 'Fuerza e hipertrofia',
    bio: '15 años formando levantadores. Si tu técnica falla, él la corrige antes de que parpadees.',
    photo: u('1550345332-09e3ac987658', 900),
    instagram: INSTAGRAM_URL,
  },
  {
    name: 'Laura Cifuentes',
    specialty: 'Entrenamiento semi-personalizado',
    bio: 'Especialista en corrección postural y poblaciones principiantes. Entrena contigo, rep a rep.',
    photo: u('1517836357463-d25dfeac3438', 900),
    instagram: INSTAGRAM_URL,
  },
  {
    name: 'Julián Rojas',
    specialty: 'Funcional y pérdida de grasa',
    bio: 'Coach de HIIT y circuitos metabólicos. Sus clases de las 6 p.m. siempre están llenas.',
    photo: u('1605296867304-46d5465a13f1', 900),
    instagram: INSTAGRAM_URL,
  },
  {
    name: 'Valentina Prieto',
    specialty: 'Movilidad y acondicionamiento',
    bio: 'Recuperación, movilidad y técnica base para que entrenes fuerte… y sin lesiones.',
    photo: u('1583454110551-21f2fa2afe61', 900),
    instagram: INSTAGRAM_URL,
  },
];

export type ScheduleClass = {
  time: string;
  name: string;
  coach: string;
  intensity: 'Alta' | 'Media' | 'Baja';
  spots: number;
};

/**
 * Horarios reales de apertura (post "Horarios Full Energy" en Instagram):
 * Lun–Jue 5–10 a.m. / 4–9 p.m. · Vie 5–10 a.m. / 4–8 p.m. · Sáb 7–10 a.m. (grupales).
 * Las clases concretas y cupos son de referencia: se agendan por la app CrossHero.
 */
export const OPENING_HOURS = [
  { days: 'Lunes a jueves', hours: '5:00 a.m. – 10:00 a.m. / 4:00 p.m. – 9:00 p.m.' },
  { days: 'Viernes', hours: '5:00 a.m. – 10:00 a.m. / 4:00 p.m. – 8:00 p.m.' },
  { days: 'Sábado', hours: '7:00 a.m. – 10:00 a.m. · Clases grupales' },
];

export const SCHEDULES: Record<string, ScheduleClass[]> = {
  Lunes: [
    {
      time: '6:00 a.m.',
      name: 'Funcional de alta intensidad',
      coach: 'Equipo FullEnergy',
      intensity: 'Alta',
      spots: 4,
    },
    { time: '7:00 a.m.', name: 'Fuerza guiada', coach: 'Equipo FullEnergy', intensity: 'Media', spots: 8 },
    {
      time: '5:00 p.m.',
      name: 'Entrenamiento semi-personalizado',
      coach: 'Equipo FullEnergy',
      intensity: 'Media',
      spots: 10,
    },
    {
      time: '6:00 p.m.',
      name: 'Funcional de alta intensidad',
      coach: 'Equipo FullEnergy',
      intensity: 'Alta',
      spots: 2,
    },
    {
      time: '7:00 p.m.',
      name: 'Fuerza y resistencia',
      coach: 'Equipo FullEnergy',
      intensity: 'Alta',
      spots: 6,
    },
  ],
  Martes: [
    { time: '6:00 a.m.', name: 'Fuerza guiada', coach: 'Equipo FullEnergy', intensity: 'Media', spots: 12 },
    { time: '7:00 a.m.', name: 'Alta intensidad', coach: 'Equipo FullEnergy', intensity: 'Alta', spots: 9 },
    {
      time: '5:00 p.m.',
      name: 'Entrenamiento semi-personalizado',
      coach: 'Equipo FullEnergy',
      intensity: 'Media',
      spots: 7,
    },
    { time: '6:00 p.m.', name: 'Funcional', coach: 'Equipo FullEnergy', intensity: 'Alta', spots: 3 },
    { time: '8:00 p.m.', name: 'Full body guiado', coach: 'Equipo FullEnergy', intensity: 'Media', spots: 5 },
  ],
  Miércoles: [
    {
      time: '6:00 a.m.',
      name: 'Funcional de alta intensidad',
      coach: 'Equipo FullEnergy',
      intensity: 'Alta',
      spots: 6,
    },
    {
      time: '7:00 a.m.',
      name: 'Fuerza y resistencia',
      coach: 'Equipo FullEnergy',
      intensity: 'Alta',
      spots: 11,
    },
    {
      time: '6:00 p.m.',
      name: 'Entrenamiento semi-personalizado',
      coach: 'Equipo FullEnergy',
      intensity: 'Media',
      spots: 0,
    },
    { time: '7:00 p.m.', name: 'Clase grupal', coach: 'Equipo FullEnergy', intensity: 'Alta', spots: 8 },
  ],
  Jueves: [
    { time: '6:00 a.m.', name: 'Alta intensidad', coach: 'Equipo FullEnergy', intensity: 'Alta', spots: 10 },
    { time: '7:00 a.m.', name: 'Fuerza guiada', coach: 'Equipo FullEnergy', intensity: 'Media', spots: 12 },
    {
      time: '6:00 p.m.',
      name: 'Funcional de alta intensidad',
      coach: 'Equipo FullEnergy',
      intensity: 'Alta',
      spots: 5,
    },
    {
      time: '7:00 p.m.',
      name: 'Entrenamiento semi-personalizado',
      coach: 'Equipo FullEnergy',
      intensity: 'Media',
      spots: 4,
    },
  ],
  Viernes: [
    {
      time: '6:00 a.m.',
      name: 'Full body de alta intensidad',
      coach: 'Equipo FullEnergy',
      intensity: 'Alta',
      spots: 7,
    },
    { time: '7:00 a.m.', name: 'Fuerza guiada', coach: 'Equipo FullEnergy', intensity: 'Media', spots: 9 },
    {
      time: '5:00 p.m.',
      name: 'Entrenamiento semi-personalizado',
      coach: 'Equipo FullEnergy',
      intensity: 'Media',
      spots: 3,
    },
    { time: '6:00 p.m.', name: 'Viernes de fuerza', coach: 'Equipo FullEnergy', intensity: 'Alta', spots: 6 },
  ],
  Sábado: [
    {
      time: '7:00 a.m.',
      name: 'Clase grupal de sábado',
      coach: 'Equipo FullEnergy',
      intensity: 'Media',
      spots: 15,
    },
    { time: '8:00 a.m.', name: 'Funcional grupal', coach: 'Equipo FullEnergy', intensity: 'Alta', spots: 8 },
    { time: '9:00 a.m.', name: 'Fuerza grupal', coach: 'Equipo FullEnergy', intensity: 'Media', spots: 12 },
  ],
  Domingo: [],
};

export const FAQS = [
  {
    q: '¿De verdad entreno acompañado desde el primer día?',
    a: 'Sí. Tu primera visita incluye una valoración gratuita con un entrenador: medimos composición corporal, movilidad y técnica. De ahí sale tu plan, y en cada sesión hay entrenadores en piso corrigiendo tu postura.',
  },
  {
    q: '¿Puedo congelar mi plan si viajo o me enfermo?',
    a: 'Escríbenos al WhatsApp 312 493 3736 y lo revisamos según tu plan (Eagle, Lion o Shark). Sin letra pequeña y sin vueltas: lo coordinamos contigo directamente.',
  },
  {
    q: '¿El plan de alimentación está incluido?',
    a: 'Sí. Todos los planes (Eagle, Lion y Shark) incluyen guía básica de alimentación, valoración física y diario de entrenamiento para registrar tu progreso.',
  },
  {
    q: '¿Qué necesito para mi primera clase?',
    a: 'Solo ropa cómoda, tenis y una botella de agua. La valoración y la primera sesión guiada no tienen costo y no necesitas experiencia previa: entrenamos desde tu nivel actual.',
  },
  {
    q: '¿Hay horario para principiantes?',
    a: 'Sí. El entrenamiento es semi-personalizado: cada ejercicio se adapta a tu nivel desde la valoración física. Y tu primera clase de cortesía es gratis, ideal para empezar sin miedo.',
  },
  {
    q: '¿Cómo reservo mis entrenamientos?',
    a: 'A través de la app CrossHero, como lo publicamos en Instagram, o escribiéndonos al WhatsApp 312 493 3736. Las clases tienen cupo limitado para que el entrenador pueda corregir a todos.',
  },
];

export const CONTACT_INFO = {
  // Datos reales publicados en Instagram @fullenergy_col
  address: 'Calle 160 #58C-18, Bogotá',
  mapQuery: 'Calle+160+58C-18,+Bogota,+Colombia',
  hours: 'Lunes a jueves · 5:00–10:00 a.m. y 4:00–9:00 p.m. · Viernes · 5:00–10:00 a.m. y 4:00–8:00 p.m.',
};
