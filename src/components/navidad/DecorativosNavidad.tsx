import type { CSSProperties } from "react";
import {
  formatCountdownParts,
  getNavidadState,
  TARGET_2027_MS,
} from "@/lib/navidad";
import { NAVIDAD_CSS } from "@/components/navidad/navidad-styles";

/**
 * Decorativos de Navidad y Fiestas (Server Component, sin estado cliente).
 *
 * Activación automática (hora Argentina, UTC-3):
 * - 01/12/2026 00:00 -> 30/12/2026 23:59: solo decorativos CSS/SVG (0 JS).
 * - 31/12/2026 00:00 -> 01/01/2027 00:00: decorativos + contador a 2027 (script inline mínimo).
 * - 01/01/2027 00:00 -> 06/01/2027 23:59: decorativos + "Feliz 2027" (0 JS).
 *
 * Cómo se apaga:
 * - Automáticamente el 07/01/2027 a las 00:00 (hora Argentina). El `revalidate = 300`
 *   del layout hace que las rutas cacheadas cambien de fase solas sin redeploy.
 * - De forma manual e inmediata: definir `NAVIDAD=0` en el entorno del servidor
 *   (apaga todo incluso si hay `NAVIDAD_FECHA_PRUEBA` configurada).
 */

const FLAKES = [
  { x: "6%", s: "4px", d: "13s", delay: "-2s", drift: "14px", o: "0.45", c: "#fff3c4" },
  { x: "14%", s: "5px", d: "16s", delay: "-7s", drift: "-12px", o: "0.38", c: "#f1f1f1" },
  { x: "23%", s: "4px", d: "14s", delay: "-4s", drift: "18px", o: "0.42", c: "#f5c518" },
  { x: "32%", s: "6px", d: "18s", delay: "-11s", drift: "-16px", o: "0.34", c: "#f1f1f1" },
  { x: "41%", s: "4px", d: "15s", delay: "-6s", drift: "12px", o: "0.4", c: "#fff3c4" },
  { x: "52%", s: "5px", d: "17s", delay: "-9s", drift: "-14px", o: "0.36", c: "#f1f1f1" },
  { x: "61%", s: "4px", d: "13.5s", delay: "-3s", drift: "16px", o: "0.44", c: "#f5c518" },
  { x: "70%", s: "5px", d: "16.5s", delay: "-12s", drift: "-10px", o: "0.35", c: "#f1f1f1" },
  { x: "79%", s: "4px", d: "14.5s", delay: "-5s", drift: "14px", o: "0.42", c: "#fff3c4" },
  { x: "87%", s: "6px", d: "19s", delay: "-8s", drift: "-18px", o: "0.34", c: "#f1f1f1" },
  { x: "94%", s: "4px", d: "15s", delay: "-1s", drift: "-12px", o: "0.46", c: "#f5c518" },
  { x: "18%", s: "3px", d: "12.5s", delay: "-10s", drift: "10px", o: "0.35", c: "#fff3c4" },
  { x: "56%", s: "3px", d: "14s", delay: "-13s", drift: "12px", o: "0.32", c: "#f1f1f1" },
  { x: "83%", s: "3px", d: "13s", delay: "-6.5s", drift: "-14px", o: "0.38", c: "#fff3c4" },
] as const;

const COUNTDOWN_SCRIPT = `(function(){
  var el = document.querySelector('[data-navidad-countdown]');
  if (!el) return;
  var target = Number(el.getAttribute('data-target'));
  var offset = Number(el.getAttribute('data-offset') || '0');
  var hEl = el.querySelector('[data-unit="h"]');
  var mEl = el.querySelector('[data-unit="m"]');
  var sEl = el.querySelector('[data-unit="s"]');
  var dEl = el.querySelector('[data-unit="d"]');
  var labelEl = el.querySelector('.tr-navidad-label');
  var digitsEl = el.querySelector('.tr-navidad-digits');
  var greetingEl = el.querySelector('.tr-navidad-greeting');
  function pad(n){ return (n < 10 ? '0' : '') + n; }
  function showGreeting(){
    el.setAttribute('data-finished', 'true');
    if (labelEl) labelEl.hidden = true;
    if (digitsEl) digitsEl.hidden = true;
    if (greetingEl) greetingEl.hidden = false;
  }
  function render(){
    var diff = target - (Date.now() + offset);
    if (diff <= 0) {
      showGreeting();
      return false;
    }
    var total = Math.floor(diff / 1000);
    var d = Math.floor(total / 86400);
    var h = Math.floor((total % 86400) / 3600);
    var m = Math.floor((total % 3600) / 60);
    var s = total % 60;
    if (dEl) dEl.textContent = pad(d) + 'd';
    if (hEl) hEl.textContent = pad(h) + 'h';
    if (mEl) mEl.textContent = pad(m) + 'm';
    if (sEl) sEl.textContent = pad(s) + 's';
    return true;
  }
  if (!render()) return;
  var id = setInterval(function(){
    if (!render()) clearInterval(id);
  }, 1000);
})();`;

function CornerAccent({ side }: { side: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={`tr-navidad-corner tr-navidad-corner--${side}`}
      aria-hidden="true"
    >
      <path
        d="M0 0C26 8 44 22 58 44"
        stroke="#f5c518"
        strokeWidth="1.4"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
      <path
        d="M0 16C20 18 34 28 42 46"
        stroke="#dc1822"
        strokeWidth="1.4"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      <circle cx="20" cy="18" r="2.6" fill="#dc1822" fillOpacity="0.8" />
      <circle cx="38" cy="27" r="2.2" fill="#f5c518" fillOpacity="0.85" />
      <circle cx="52" cy="40" r="2" fill="#fff3c4" fillOpacity="0.8" />
      <path
        d="M28 8L29.5 11.5L33 13L29.5 14.5L28 18L26.5 14.5L23 13L26.5 11.5Z"
        fill="#f5c518"
        fillOpacity="0.9"
      />
    </svg>
  );
}

export function NavidadBadge() {
  const state = getNavidadState();
  if (state.phase === "off") {
    return null;
  }

  const parts =
    state.phase === "contador"
      ? formatCountdownParts(state.remainingMs)
      : null;

  if (state.phase === "navidad") {
    return (
      <div className="tr-navidad-badge">
        <span className="tr-navidad-dot" aria-hidden="true" />
        <span className="tr-navidad-greeting">Felices Fiestas</span>
      </div>
    );
  }

  if (state.phase === "contador" && parts) {
    return (
      <>
        <div
          className="tr-navidad-badge"
          data-navidad-countdown=""
          data-target={TARGET_2027_MS}
          data-offset={state.offsetMs}
          aria-live="off"
          suppressHydrationWarning
        >
          <span className="tr-navidad-dot" aria-hidden="true" />
          <span className="tr-navidad-label" suppressHydrationWarning>
            Año Nuevo
          </span>
          <span className="tr-navidad-digits" suppressHydrationWarning>
            {parts.days !== "00" ? (
              <span
                className="tr-navidad-unit"
                data-unit="d"
                suppressHydrationWarning
              >
                {`${parts.days}d`}
              </span>
            ) : null}
            <span
              className="tr-navidad-unit"
              data-unit="h"
              suppressHydrationWarning
            >
              {`${parts.hours}h`}
            </span>
            <span
              className="tr-navidad-unit"
              data-unit="m"
              suppressHydrationWarning
            >
              {`${parts.minutes}m`}
            </span>
            <span
              className="tr-navidad-unit"
              data-unit="s"
              suppressHydrationWarning
            >
              {`${parts.seconds}s`}
            </span>
          </span>
          <span
            className="tr-navidad-greeting"
            hidden
            suppressHydrationWarning
          >
            Feliz 2027
          </span>
        </div>
        <script dangerouslySetInnerHTML={{ __html: COUNTDOWN_SCRIPT }} />
      </>
    );
  }

  if (state.phase === "anio-nuevo") {
    return (
      <div className="tr-navidad-badge">
        <span className="tr-navidad-dot" aria-hidden="true" />
        <span className="tr-navidad-greeting">Feliz 2027</span>
      </div>
    );
  }

  return null;
}

export function DecorativosNavidad() {
  const state = getNavidadState();
  if (state.phase === "off") {
    return null;
  }

  return (
    <>
      <style>{NAVIDAD_CSS}</style>

      <div className="tr-navidad-layer" aria-hidden="true">
        <CornerAccent side="left" />
        <CornerAccent side="right" />
        {FLAKES.map((flake, idx) => (
          <span
            key={idx}
            className="tr-navidad-flake"
            style={
              {
                "--x": flake.x,
                "--s": flake.s,
                "--d": flake.d,
                "--delay": flake.delay,
                "--drift": flake.drift,
                "--o": flake.o,
                "--c": flake.c,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </>
  );
}
