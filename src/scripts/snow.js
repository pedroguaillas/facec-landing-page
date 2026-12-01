// Nieve suave para el hero en temporada navideña.
// Canvas + requestAnimationFrame, sin librerías. Se activa solo si <html> tiene la
// clase `navidad` (ver Layout.astro / src/lib/navidad.js) y no hay reduced motion.

const MAX_FLAKES_DESKTOP = 40;
const MAX_FLAKES_MOBILE = 20;
const MOBILE_BREAKPOINT = 768;

/** @param {HTMLCanvasElement | null} canvas */
export function initSnow(canvas) {
  if (!canvas || !document.documentElement.classList.contains("navidad")) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducedMotion.matches) {
    canvas.remove();
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let flakes = [];
  let rafId = 0;
  let lastTime = 0;
  let inView = true;

  const random = (min, max) => min + Math.random() * (max - min);

  const makeFlake = (startAnywhere) => ({
    x: random(0, width),
    y: startAnywhere ? random(0, height) : random(-20, -4),
    r: random(1, 2.6),
    speed: random(14, 34), // px/s
    drift: random(0.3, 0.9),
    phase: random(0, Math.PI * 2),
    // Dorado ocasional para la paleta FACEC; el resto, blanco suave.
    color: Math.random() < 0.2 ? "253, 230, 138" : "255, 255, 255",
    alpha: random(0.35, 0.75),
  });

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const target = window.innerWidth < MOBILE_BREAKPOINT ? MAX_FLAKES_MOBILE : MAX_FLAKES_DESKTOP;
    if (flakes.length > target) flakes.length = target;
    while (flakes.length < target) flakes.push(makeFlake(true));
  }

  function frame(time) {
    const dt = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 0;
    lastTime = time;

    ctx.clearRect(0, 0, width, height);
    for (const f of flakes) {
      f.y += f.speed * dt;
      f.phase += dt * f.drift;
      f.x += Math.sin(f.phase) * 0.3;

      if (f.y - f.r > height) Object.assign(f, makeFlake(false));
      if (f.x < -5) f.x = width + 5;
      if (f.x > width + 5) f.x = -5;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${f.color}, ${f.alpha})`;
      ctx.fill();
    }
    rafId = requestAnimationFrame(frame);
  }

  function start() {
    if (rafId || document.hidden || !inView || reducedMotion.matches) return;
    lastTime = 0;
    rafId = requestAnimationFrame(frame);
  }

  function stop() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
  }

  resize();

  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(resize, 150);
  });

  // Page Visibility API: pausa cuando la pestaña no está visible.
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));

  // Pausa también cuando el hero sale de pantalla (ahorra CPU/batería en móvil).
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    inView ? start() : stop();
  }).observe(canvas);

  // Si el usuario activa reduced motion con la página abierta, se apaga por completo.
  reducedMotion.addEventListener?.("change", (e) => {
    if (e.matches) {
      stop();
      canvas.remove();
    }
  });

  start();
}
