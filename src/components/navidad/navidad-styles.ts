/**
 * Estilos puros de temporada (Navidad / Año Nuevo).
 * Se inyectan inline solo cuando la campaña está activa; con NAVIDAD=0
 * o fuera de fecha no se emite ningún byte de CSS.
 * Usa únicamente `transform` y `opacity` para no disparar layout ni paint.
 */
export const NAVIDAD_CSS = `
.tr-navidad-layer {
  position: fixed;
  inset: 0;
  z-index: 30;
  pointer-events: none;
  overflow: hidden;
}

.tr-navidad-corner {
  position: absolute;
  top: 0;
  width: 96px;
  height: 96px;
  opacity: 0.72;
}

.tr-navidad-corner--left {
  left: 0;
}

.tr-navidad-corner--right {
  right: 0;
  transform: scaleX(-1);
}

@media (min-width: 768px) {
  .tr-navidad-corner {
    width: 132px;
    height: 132px;
  }
}

.tr-navidad-flake {
  position: absolute;
  top: -12px;
  left: var(--x, 50%);
  width: var(--s, 5px);
  height: var(--s, 5px);
  border-radius: 9999px;
  background: var(--c, #fff3c4);
  opacity: var(--o, 0.55);
  will-change: transform, opacity;
  animation: tr-navidad-fall var(--d, 14s) linear var(--delay, 0s) infinite;
}

@keyframes tr-navidad-fall {
  0% {
    transform: translate3d(0, -16px, 0) scale(0.9);
    opacity: 0;
  }
  12% {
    opacity: var(--o, 0.55);
  }
  88% {
    opacity: var(--o, 0.55);
  }
  100% {
    transform: translate3d(var(--drift, 18px), 102vh, 0) scale(1);
    opacity: 0;
  }
}

.tr-navidad-badge {
  position: absolute;
  top: calc(100% + 6px);
  left: 50%;
  transform: translateX(-50%);
  z-index: 40;
  pointer-events: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  max-width: calc(100vw - 1.5rem);
  padding: 0.3125rem 0.75rem;
  border-radius: 9999px;
  border: 1px solid rgba(245, 197, 24, 0.42);
  background: rgba(23, 27, 30, 0.88);
  color: #f1f1f1;
  font-size: 0.75rem;
  line-height: 1.2;
  letter-spacing: 0.01em;
  white-space: nowrap;
  box-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.45);
}

@media (min-width: 768px) {
  .tr-navidad-badge {
    top: calc(100% + 8px);
    gap: 0.5rem;
    padding: 0.375rem 0.9rem;
    font-size: 0.8125rem;
  }
}

.tr-navidad-dot {
  width: 0.45rem;
  height: 0.45rem;
  flex-shrink: 0;
  border-radius: 9999px;
  background: #f5c518;
}

.tr-navidad-label {
  color: rgba(241, 241, 241, 0.82);
  font-weight: 500;
  white-space: nowrap;
}

.tr-navidad-digits {
  display: inline-flex;
  align-items: baseline;
  gap: 0.25rem;
  font-variant-numeric: tabular-nums;
  font-weight: 700;
  color: #fff3c4;
}

.tr-navidad-unit {
  display: inline-block;
  min-width: 2.05ch;
  text-align: right;
}

.tr-navidad-greeting {
  font-weight: 700;
  color: #fff3c4;
  letter-spacing: 0.02em;
}

.tr-navidad-badge [hidden] {
  display: none;
}

@media (prefers-reduced-motion: reduce) {
  .tr-navidad-flake {
    animation: none !important;
    display: none;
  }
}
`;
