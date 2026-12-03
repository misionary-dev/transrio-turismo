# Campaña de Navidad y Fin de Año 2026–2027 — Transrio Turismo

Issue de referencia: `misionary-dev/transrio-turismo#10`

## Activación automática por fecha (hora Argentina, UTC-3)

Configurada en `src/lib/campaigns.ts`:

| Campaña | Inicio (inclusive) | Fin (exclusivo) | Badge hero |
|---|---|---|---|
| `navidad-2026` | `2026-12-02T00:00:00-03:00` | `2026-12-26T00:00:00-03:00` | Felices fiestas · Paquetes y salidas especiales Transrío |
| `anio-nuevo-reyes-2027` | `2026-12-26T00:00:00-03:00` | `2027-01-07T00:00:00-03:00` | ¡Feliz 2027! · Viajes y salidas especiales de fin de año |

A partir del **7 de enero de 2027 a las 00:00 (ARG)** la ambientación festiva se apaga automáticamente y el calendario continúa con `verano-2027`.

## Preview antes del 02/12 y kill switch

- **Preview en navegador (cliente):** agregar `?campaign=navidad-2026` o `?campaign=anio-nuevo-reyes-2027` a la URL (o `?campaign=off` para simular apagado).
- **Kill switch / override por entorno (`NEXT_PUBLIC_HOLIDAY_CAMPAIGN`):**
  - `off` / `false` / `0` → apaga `navidad-2026` y `anio-nuevo-reyes-2027` sin esperar fecha.
  - `on` / `navidad` → fuerza `navidad-2026`.
  - `anio-nuevo` → fuerza `anio-nuevo-reyes-2027`.
  - vacío / `auto` → comportamiento automático por calendario.

## Qué se agregó

- `src/lib/campaigns.ts`: ajuste de inicio `navidad-2026` al `2026-12-02`, copy específico para paquetes y salidas especiales de Transrío, soporte `NEXT_PUBLIC_HOLIDAY_CAMPAIGN` y `?campaign=`.
- `src/components/Campaigns.tsx`: `resolveClientCampaignKey` y `CampaignHeroAtmosphere` (destellos CSS livianos, `pointer-events-none`, `prefers-reduced-motion`).
- `src/components/AIMarketingHeroKelo.tsx` y `src/app/page.tsx`: montaje de `CampaignHeroAtmosphere` detrás del contenido del hero.
- `src/app/globals.css`: animación `tr-holiday-twinkle` con `prefers-reduced-motion: reduce`.

## Cómo retirar todo después del 6 de enero

El calendario ya se desactiva solo el `2027-01-07T00:00:00-03:00`. Si se desea limpiar el código de temporada 2026:
1. Opcionalmente quitar `CampaignHeroAtmosphere` de `src/app/page.tsx` y la prop `atmosphere` de `src/components/AIMarketingHeroKelo.tsx`.
2. Quitar `.tr-holiday-sparkle` y `@keyframes tr-holiday-twinkle` de `src/app/globals.css`.
3. Eliminar este documento (`docs/campana-navidad-2026.md`) si ya no aplica.
