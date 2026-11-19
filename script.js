/* =========================================================
   1) BILDER (hier eigene Bilder eintragen)
   ========================================================= */
const images = [
  "https://www.ats.hugo-salazar.com/wp-content/uploads/2023/04/zzor.jpeg",
  "https://www.ats.hugo-salazar.com/wp-content/uploads/2023/04/pincho.jpeg",
  "https://www.ats.hugo-salazar.com/wp-content/uploads/2023/04/marisa.jpeg",
  "https://www.ats.hugo-salazar.com/wp-content/uploads/2023/04/vicente.jpeg",
  "https://www.ats.hugo-salazar.com/wp-content/uploads/2023/04/leoben.jpeg"
];

/* =========================================================
   2) EINSTELLUNGEN
   ========================================================= */
const TILE_H_FACTOR = 0.78;    // Bildhöhe vorne = Fensterhöhe mal Wert
const TILE_W_FACTOR = 0.275;   // Bildbreite vorne = Fensterbreite mal Wert
const TILE_W_MOBILE = 0.42;    // dasselbe für schmale Fenster (Handy)
const Y_SHIFT       = 0.03;    // Bilder leicht nach unten schieben (Platz für eine Leiste oben)

const STEP          = 0.2;     // Verkleinerung pro Bild (0.2 = jedes Bild 20 % kleiner als das vorige)
const CURVE         = 1.5;     // Abstand zur Mitte: größer = Bilder rücken schneller zusammen
const SCROLL_PER_STEP = 0.6;   // Scrollweg pro Bild, Anteil der Fensterhöhe (kleiner = schneller)

const FADE_FRONT    = 0.8;     // Ausblenden nach vorne (in Bildabständen)
const MIN_SCALE     = 0.08;    // unter dieser Größe ist ein Bild unsichtbar

const WHEEL_SPEED   = 1.2;     // Mausrad und Touchpad
const TOUCH_SPEED   = 2.2;     // Wischen am Handy
const SMOOTHING     = 0.08;    // 0.02 = träge, 0.2 = direkt

// So viele Positionen, dass immer genug Bilder für die Mitte da sind
const PAIRS = Math.ceil(1 / STEP) + 3;

// Werden in layout() aus der Fenstergröße berechnet
let CENTER_X = 0, STEP_PX = 1;

/* =========================================================
   3) BILDER ERZEUGEN (links und rechts je eines pro Position)
   ========================================================= */
const stage  = document.getElementById("stage");
const tunnel = document.getElementById("tunnel");
const tiles  = [];

for (let i = 0; i < PAIRS; i++) {
  [-1, 1].forEach(side => {                 // -1 = links, 1 = rechts
    const img = document.createElement("img");
    img.className = "tile";
    img.alt = "";
    img.draggable = false;
    img.src = images[(i * 2 + (side > 0 ? 1 : 0)) % images.length];
    stage.appendChild(img);
    tiles.push({ el: img, i, side });
  });
}

/* =========================================================
   4) EINGABE-ZUSTAND (vor layout(), weil layout() current nutzt)
   ========================================================= */
let target  = 0;   // wohin die Galerie soll
let current = 0;   // wo sie gerade ist

/* =========================================================
   5) LAYOUT: alles aus der Fenstergröße berechnen
   ========================================================= */
function layout() {
  const W = window.innerWidth;
  const H = window.innerHeight;

  const tileH = H * TILE_H_FACTOR;
  const tileW = W * (W < 760 ? TILE_W_MOBILE : TILE_W_FACTOR);

  CENTER_X = W / 2 - tileW / 2;     // vorderes Bild berührt genau den Bildschirmrand
  STEP_PX  = H * SCROLL_PER_STEP;   // Scrollweg für ein Bild

  tiles.forEach(({ el }) => {
    el.style.width      = tileW + "px";
    el.style.height     = tileH + "px";
    el.style.marginLeft = (-tileW / 2) + "px";
    el.style.marginTop  = (-tileH / 2 + H * Y_SHIFT) + "px";
  });

  render(current);
}

// Nur bei Breitenänderung neu rechnen (am Handy ändert sich beim Scrollen die Höhe)
let lastW = window.innerWidth;
window.addEventListener("resize", () => {
  if (window.innerWidth === lastW) return;
  lastW = window.innerWidth;
  layout();
});

/* =========================================================
   6) RENDER: Größe und Position jedes Bildes berechnen
   ========================================================= */
const mod = (a, n) => ((a % n) + n) % n;     // Modulo, auch bei negativen Zahlen
const clamp01 = (v) => Math.min(1, Math.max(0, v));

function render(offset) {
  const shift = offset / STEP_PX;            // Scrollstand in Bildabständen

  tiles.forEach(({ el, i, side }) => {

    // q = Abstand zur Vorderseite in Bildern: 0 = ganz vorne, wächst Richtung Mitte.
    // Bereich -1 ... PAIRS-1, danach beginnt es wieder von vorne (Endlosschleife).
    const q = mod((PAIRS - 1 - i) - shift + 1, PAIRS) - 1;

    // Größe: vorne 1, pro Bild um STEP kleiner
    const s = 1 - STEP * q;

    // Vorne ausblenden, in der Mitte einblenden
    const fadeFront = clamp01((q + FADE_FRONT) / FADE_FRONT);
    const fadeBack  = clamp01((s - MIN_SCALE) / 0.12);
    const opacity   = Math.min(fadeFront, fadeBack);

    if (opacity < 0.01) {
      el.style.visibility = "hidden";        // wird nicht mehr gezeichnet
      return;
    }

    // Abstand der Bildmitte von der Bildschirmmitte
    const x = side * CENTER_X * Math.pow(s, CURVE);

    el.style.visibility = "visible";
    el.style.opacity    = opacity;
    el.style.zIndex     = Math.round(s * 1000);   // größere Bilder liegen vorne
    el.style.transform  = `translate(${x}px, 0) scale(${s})`;
  });
}

/* =========================================================
   7) EINGABE: Scrollen ändert nur das Ziel (target)
   ========================================================= */

// Mausrad und Touchpad
window.addEventListener("wheel", (e) => {
  e.preventDefault();
  target += e.deltaY * WHEEL_SPEED;
}, { passive: false });

// Wischen am Handy
let lastY = null;

tunnel.addEventListener("touchstart", (e) => {
  lastY = e.touches[0].clientY;
}, { passive: true });

tunnel.addEventListener("touchmove", (e) => {
  e.preventDefault();
  const y = e.touches[0].clientY;
  target += (lastY - y) * TOUCH_SPEED;      // nach oben wischen = vorwärts
  lastY = y;
}, { passive: false });

tunnel.addEventListener("touchend", () => { lastY = null; });

// Pfeiltasten und Leertaste
window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown" || e.key === " ") target += STEP_PX * 0.5;
  if (e.key === "ArrowUp") target -= STEP_PX * 0.5;
});

/* =========================================================
   8) ANIMATIONSSCHLEIFE: läuft nur, solange sich etwas bewegt
   ========================================================= */
let running = false;

function loop() {
  current += (target - current) * SMOOTHING;   // 8 % der Reststrecke pro Frame
  render(current);

  if (Math.abs(target - current) > 0.1) {
    requestAnimationFrame(loop);
  } else {
    running = false;
  }
}

function start() {
  if (!running) {
    running = true;
    requestAnimationFrame(loop);
  }
}

["wheel", "touchmove", "keydown"].forEach(evt =>
  window.addEventListener(evt, start, { passive: true })
);

/* =========================================================
   9) START
   ========================================================= */
layout();   // Größen berechnen und Startposition zeichnen