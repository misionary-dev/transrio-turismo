/**
 * Lógica de fechas y fases para los decorativos de Navidad y Año Nuevo.
 *
 * Ventanas en hora de Argentina (UTC-3, America/Argentina/Buenos_Aires):
 * - 2026-12-01 00:00 a 2026-12-30 23:59 -> "navidad" (solo decorativos, cero JS)
 * - 2026-12-31 00:00 a 2027-01-01 00:00 -> "contador" (decorativos + contador a 2027)
 * - 2027-01-01 00:00 a 2027-01-06 23:59 -> "anio-nuevo" (decorativos + "Feliz 2027", cero JS)
 *
 * Variables de entorno (servidor):
 * - NAVIDAD=0 o NEXT_PUBLIC_NAVIDAD=0: apaga todo incluso con fecha de prueba.
 * - NAVIDAD=1 o NEXT_PUBLIC_NAVIDAD=1: fuerza la fase "navidad" si hoy está fuera de ventana.
 * - NAVIDAD_FECHA_PRUEBA: fecha ISO (ej. "2026-12-31T20:00:00-03:00") para simular "ahora".
 */

export type NavidadPhase = "off" | "navidad" | "contador" | "anio-nuevo";

export interface NavidadState {
  phase: NavidadPhase;
  remainingMs: number;
  offsetMs: number;
}

export interface CountdownParts {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

export const START_DECORATIVOS_MS = Date.parse("2026-12-01T00:00:00-03:00");
export const START_CONTADOR_MS = Date.parse("2026-12-31T00:00:00-03:00");
export const TARGET_2027_MS = Date.parse("2027-01-01T00:00:00-03:00");
// Exclusivo: cubre hasta el 2027-01-06 23:59:59.999 hora Argentina.
export const END_FIESTAS_MS = Date.parse("2027-01-07T00:00:00-03:00");

function pad2(value: number): string {
  return String(Math.max(0, Math.floor(value))).padStart(2, "0");
}

export function formatCountdownParts(remainingMs: number): CountdownParts {
  const totalSeconds = Math.max(0, Math.floor(remainingMs / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days: pad2(days),
    hours: pad2(hours),
    minutes: pad2(minutes),
    seconds: pad2(seconds),
  };
}

export function getNavidadState(): NavidadState {
  const flag = process.env.NAVIDAD ?? process.env.NEXT_PUBLIC_NAVIDAD;
  if (flag === "0") {
    return { phase: "off", remainingMs: 0, offsetMs: 0 };
  }

  const realNowMs = Date.now();
  const testIso = process.env.NAVIDAD_FECHA_PRUEBA?.trim();
  const parsedTestMs = testIso ? Date.parse(testIso) : Number.NaN;
  const hasValidTestDate = Number.isFinite(parsedTestMs);

  const nowMs = hasValidTestDate ? parsedTestMs : realNowMs;
  const offsetMs = hasValidTestDate ? parsedTestMs - realNowMs : 0;

  if (nowMs >= START_DECORATIVOS_MS && nowMs < START_CONTADOR_MS) {
    return { phase: "navidad", remainingMs: 0, offsetMs };
  }

  if (nowMs >= START_CONTADOR_MS && nowMs < TARGET_2027_MS) {
    return {
      phase: "contador",
      remainingMs: Math.max(0, TARGET_2027_MS - nowMs),
      offsetMs,
    };
  }

  if (nowMs >= TARGET_2027_MS && nowMs < END_FIESTAS_MS) {
    return { phase: "anio-nuevo", remainingMs: 0, offsetMs };
  }

  if (flag === "1") {
    return { phase: "navidad", remainingMs: 0, offsetMs: 0 };
  }

  return { phase: "off", remainingMs: 0, offsetMs: 0 };
}
