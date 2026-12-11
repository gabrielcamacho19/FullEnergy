# Carpeta de assets — FullEnergy

Actualmente las fotos y videos se cargan desde URLs externas gratuitas
(Unsplash y Pexels) definidas en **`src/data/content.ts`**
(`IMAGES`, `VIDEOS`, `GALLERY`, `SERVICES`, `TEAM`).

## Para reemplazar por el material real del gimnasio

1. Sube los archivos reales a esta carpeta (`src/assets/`), por ejemplo:
   - `hero.mp4` — video principal del hero (ideal: <1280px, <8 MB, loop corto)
   - `coach-assist.jpg` — entrenador corrigiendo postura
   - `foto-equipo.jpg` — retrato de cada entrenador
2. Importa el archivo en `src/data/content.ts`:
   ```ts
   import heroVideo from './assets/hero.mp4';
   ```
   y reemplaza la URL correspondiente en `VIDEOS` / `IMAGES`.
3. Importa en `src/vite-env.d.ts` si TypeScript no reconoce `.mp4`/`.jpg`
   (Vite ya incluye los tipos básicos en `vite/client`).

El logo real reemplaza al componente placeholder `src/components/Logo.tsx`
y el favicon `public/favicon.svg`.
