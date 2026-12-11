"use client";

import { useCallback } from "react";
import { CalendarDays, MapPin, Sun } from "@/components/icons/ui";
import { packageDetails } from "@/data/package-details";
import {
  getDestinationKey,
  getDisplayTitle,
  getNights,
  type Season,
} from "@/lib/package-presentation";

export type FilterState = {
  destino: string[];
  duracion: string[];
  temporada: string[];
};

interface FiltersProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

type Option = { value: string; label: string };

/**
 * Opciones de filtro derivadas de los paquetes publicados, en el orden en que
 * aparecen. Así un paquete nuevo aparece solo en los filtros que le
 * corresponden, sin listas fijas que haya que mantener a mano.
 */
function uniqueOptions(options: (Option | null)[]): Option[] {
  const seen = new Set<string>();
  return options.filter((o): o is Option => {
    if (!o || seen.has(o.value)) return false;
    seen.add(o.value);
    return true;
  });
}

/** Un destino por grupo: el valor es el prefijo común y la etiqueta, el título más corto. */
const DESTINOS: Option[] = uniqueOptions(
  packageDetails.map((pkg) => {
    const key = getDestinationKey(pkg);
    const group = packageDetails.filter((p) => {
      const k = getDestinationKey(p);
      return key === k || key.startsWith(k + "-") || k.startsWith(key + "-");
    });
    const root = group
      .map(getDestinationKey)
      .reduce((a, b) => (b.length < a.length ? b : a));
    const label = group
      .map((p) =>
        getDisplayTitle(p)
          .split(/\s+—\s+/)[0]
          .trim(),
      )
      .reduce((a, b) => (b.length < a.length ? b : a));
    return { value: root, label };
  }),
);

const DURACIONES: Option[] = uniqueOptions(
  packageDetails
    .map(getNights)
    .filter((n): n is number => n != null)
    .sort((a, b) => a - b)
    .map((n) => ({
      value: `${n}-noches`,
      label: `${n} ${n === 1 ? "Noche" : "Noches"}`,
    })),
);

const ORDEN_TEMPORADAS: Season[] = ["Verano", "Otoño", "Invierno", "Primavera"];

const TEMPORADAS: Option[] = ORDEN_TEMPORADAS.map((season) => ({
  value: season === "Otoño" ? "otono" : season.toLowerCase(),
  label: season,
}));

export function PackagesPageFilters({ filters, onFilterChange }: FiltersProps) {
  const toggleFilter = useCallback(
    (category: keyof FilterState, value: string) => {
      const current = filters[category];
      const updated = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      onFilterChange({ ...filters, [category]: updated });
    },
    [filters, onFilterChange],
  );

  const clearFilters = useCallback(() => {
    onFilterChange({ destino: [], duracion: [], temporada: [] });
  }, [onFilterChange]);

  const hasActiveFilters =
    filters.destino.length > 0 ||
    filters.duracion.length > 0 ||
    filters.temporada.length > 0;

  return (
    <aside className="flex flex-col gap-6">
      {/* Header */}
      <div>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-brand-red-mid hover:underline"
          >
            Limpiar todos
          </button>
        )}
      </div>

      {/* Destino */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-brand-red-mid" />
          <p className="font-semibold text-brand-black">Destino</p>
        </div>
        <div className="space-y-2">
          {DESTINOS.map((destino) => (
            <label
              key={destino.value}
              className="flex items-center gap-2 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={filters.destino.includes(destino.value)}
                onChange={() => toggleFilter("destino", destino.value)}
                className="h-4 w-4 rounded border-gray-300 text-brand-red-mid cursor-pointer"
              />
              <span className="text-sm text-foreground/80">
                {destino.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Duración */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-brand-red-mid" />
          <p className="font-semibold text-brand-black">Duración</p>
        </div>
        <div className="space-y-2">
          {DURACIONES.map((duracion) => (
            <label
              key={duracion.value}
              className="flex items-center gap-2 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={filters.duracion.includes(duracion.value)}
                onChange={() => toggleFilter("duracion", duracion.value)}
                className="h-4 w-4 rounded border-gray-300 text-brand-red-mid cursor-pointer"
              />
              <span className="text-sm text-foreground/80">
                {duracion.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Temporada */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center gap-2">
          <Sun className="h-4 w-4 text-brand-red-mid" />
          <p className="font-semibold text-brand-black">Temporada</p>
        </div>
        <div className="space-y-2">
          {TEMPORADAS.map((temporada) => (
            <label
              key={temporada.value}
              className="flex items-center gap-2 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={filters.temporada.includes(temporada.value)}
                onChange={() => toggleFilter("temporada", temporada.value)}
                className="h-4 w-4 rounded border-gray-300 text-brand-red-mid cursor-pointer"
              />
              <span className="text-sm text-foreground/80">
                {temporada.label}
              </span>
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}
