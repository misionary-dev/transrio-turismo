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

.navidad-card-foto {
  position: relative;
}

.navidad-card-foto::before {
  content: "";
  position: absolute;
  z-index: 4;
  pointer-events: none;
  left: 0;
  right: 0;
  top: -2px;
  height: 34px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 44'%3E%3Cpath d='M0 4Q50 34 100 4T200 4' fill='none' stroke='%23dc1822' stroke-width='3'/%3E%3Cpath d='M0 4Q50 34 100 4T200 4' fill='none' stroke='%23fff3c4' stroke-width='1' opacity='.8'/%3E%3Cg stroke='%23dc1822' stroke-width='1'%3E%3Cg transform='translate(22 13)'%3E%3Crect x='-2.5' y='-1' width='5' height='4' rx='1' fill='%23dc1822'/%3E%3Cellipse cy='9' rx='4.6' ry='6.6' fill='%23f5c518'/%3E%3C/g%3E%3Cg transform='translate(50 19)'%3E%3Crect x='-2.5' y='-1' width='5' height='4' rx='1' fill='%23dc1822'/%3E%3Cellipse cy='9' rx='4.6' ry='6.6' fill='%23fff3c4'/%3E%3C/g%3E%3Cg transform='translate(78 13)'%3E%3Crect x='-2.5' y='-1' width='5' height='4' rx='1' fill='%23dc1822'/%3E%3Cellipse cy='9' rx='4.6' ry='6.6' fill='%23f5c518'/%3E%3C/g%3E%3Cg transform='translate(122 13)'%3E%3Crect x='-2.5' y='-1' width='5' height='4' rx='1' fill='%23dc1822'/%3E%3Cellipse cy='9' rx='4.6' ry='6.6' fill='%23fff3c4'/%3E%3C/g%3E%3Cg transform='translate(150 19)'%3E%3Crect x='-2.5' y='-1' width='5' height='4' rx='1' fill='%23dc1822'/%3E%3Cellipse cy='9' rx='4.6' ry='6.6' fill='%23f5c518'/%3E%3C/g%3E%3Cg transform='translate(178 13)'%3E%3Crect x='-2.5' y='-1' width='5' height='4' rx='1' fill='%23dc1822'/%3E%3Cellipse cy='9' rx='4.6' ry='6.6' fill='%23fff3c4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E") 0 0/155px 34px repeat-x;
  filter: drop-shadow(0 2px 2px rgba(0, 0, 0, 0.35));
}

.navidad-card-foto::after {
  content: "";
  position: absolute;
  z-index: 3;
  pointer-events: none;
  left: 0;
  right: 0;
  top: -2px;
  height: 50px;
  background:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 44'%3E%3Cg opacity='.6'%3E%3Ccircle cx='22' cy='22' r='11' fill='%23f5c518'/%3E%3Ccircle cx='50' cy='28' r='11' fill='%23fff3c4'/%3E%3Ccircle cx='78' cy='22' r='11' fill='%23f5c518'/%3E%3Ccircle cx='122' cy='22' r='11' fill='%23fff3c4'/%3E%3Ccircle cx='150' cy='28' r='11' fill='%23f5c518'/%3E%3Ccircle cx='178' cy='22' r='11' fill='%23fff3c4'/%3E%3C/g%3E%3C/svg%3E") 0 0/155px 34px repeat-x,
    linear-gradient(180deg, rgba(0, 0, 0, 0.32), transparent);
  animation: tr-navidad-guirnalda-titila 2.6s ease-in-out infinite alternate;
}

@keyframes tr-navidad-guirnalda-titila {
  from {
    opacity: 0.3;
  }
  to {
    opacity: 1;
  }
}

@media (max-width: 639px) {
  .navidad-card-foto::before {
    background-size: 127px 28px;
    height: 28px;
  }

  .navidad-card-foto::after {
    background-size: 127px 28px, auto;
    height: 41px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .tr-navidad-flake {
    animation: none !important;
    display: none;
  }

  .navidad-card-foto::after {
    animation: none;
    opacity: 0.75;
  }
}
`;
