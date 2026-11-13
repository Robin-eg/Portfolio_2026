/* =========================================================
   1) INHALTE
   Pro Eintrag: Titel, Zielseite und mehrere Frames (Hover-Animation)
   ========================================================= */
const items = [
  {
    title: "Zzor / Bass",
    href: "raum.html?p=zzor",
    frames: ["bilder/zzor-1.jpg", "bilder/zzor-2.jpg", "bilder/zzor-3.jpg"]
  },

  // weitere Personen ...
];

/* =========================================================
   2) EINSTELLUNGEN
   ========================================================= */
const PAIRS       = 10;            // Anzahl Positionen in der Tiefe (je 2 Bilder)
const GAP         = 600;           // Tiefenabstand (muss größer als die Bildbreite sein)
const WALL_X      = 430;           // Abstand der Wände von der Mitte
const LENGTH      = PAIRS * GAP;   // Gesamtlänge des Tunnels
const CAMERA      = 400;           // Tiefe, bei der Bilder an der Kamera vorbei sind
const WHEEL_SPEED = 1.2;           // Mausrad und Touchpad
const TOUCH_SPEED = 2.2;           // Wischen am Handy
const SMOOTHING   = 0.08;          // 0.02 = träge, 0.2 = direkt
const FRAME_MS    = 180;           // Zeit pro Frame beim Hover

/* =========================================================
   3) FRAMES VORLADEN (kein Flackern beim ersten Hover)
   ========================================================= */
items.forEach(item => {
  item.frames.forEach(src => {
    const pre = new Image();
    pre.src = src;
  });
});

/* =========================================================
   4) KACHELN ERZEUGEN
   ========================================================= */
const stage = document.getElementById("stage");
const tunnel = document.getElementById("tunnel");
const tiles = [];

for (let i = 0; i < PAIRS; i++) {
  [-1, 1].forEach(side => {                 // -1 = links, 1 = rechts
    const item = items[(i * 2 + (side > 0 ? 1 : 0)) % items.length];

    const a = document.createElement("a");
    a.className = "tile";
    a.href = item.href;
    a.setAttribute("aria-label", item.title);

    const img = document.createElement("img");
    img.src = item.frames[0];
    img.alt = "";
    img.draggable = false;

    a.appendChild(img);
    stage.appendChild(a);

    const tile = { el: a, img, i, side, frames: item.frames, frame: 0, timer: null };
    a._tile = tile;                         // vom Element zurück zur Kachel
    tiles.push(tile);

    // Tastatur: Fokus startet dieselbe Animation wie Hover
    a.addEventListener("focus", () => startAnim(tile));
    a.addEventListener("blur",  () => stopAnim(tile));
  });
}

/* =========================================================
   5) HOVER-ANIMATION (wie ein GIF)
   ========================================================= */
function startAnim(tile) {
  if (tile.timer) return;                   // läuft schon
  tile.timer = setInterval(() => {
    tile.frame = (tile.frame + 1) % tile.frames.length;
    tile.img.src = tile.frames[tile.frame];
  }, FRAME_MS);
}

function stopAnim(tile) {
  clearInterval(tile.timer);
  tile.timer = null;
  tile.frame = 0;
  tile.img.src = tile.frames[0];
}

/* =========================================================
   6) HOVER-ERKENNUNG
   Wir fragen selbst, was unter der Maus liegt. So aktualisiert sich
   der Hover auch, wenn der Tunnel sich unter einer stillen Maus bewegt.
   ========================================================= */
const mouse = { x: -1, y: -1 };
let hovered = null;

function setHovered(tile) {
  if (tile === hovered) return;
  if (hovered) stopAnim(hovered);
  hovered = tile;
  if (tile) startAnim(tile);
}

function updateHover() {
  if (mouse.x < 0) { setHovered(null); return; }
  const el = document.elementFromPoint(mouse.x, mouse.y);
  const link = el && el.closest ? el.closest(".tile") : null;
  setHovered(link ? link._tile : null);
}

window.addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse") return;    // Handy hat kein Hover
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  updateHover();
});

document.addEventListener("pointerleave", () => {
  mouse.x = -1;
  updateHover();
});

/* =========================================================
   7) RENDER: Position jeder Kachel berechnen
   ========================================================= */
function render(offset) {
  tiles.forEach((tile) => {
    const { el, i, side } = tile;

    const p = (((i * GAP + offset) % LENGTH) + LENGTH) % LENGTH;
    const z = p - (LENGTH - CAMERA);

    // Hinten schon nach kurzer Strecke voll sichtbar, vorne erst spät ausblenden
    const fadeIn  = Math.min(1, p / 120);
    const fadeOut = z > 150 ? Math.max(0, 1 - (z - 150) / 250) : 1;
    const opacity = Math.min(fadeIn, fadeOut);

    el.style.opacity = opacity;
    el.style.transform =
      `translate3d(${side * WALL_X}px, 0, ${z}px) rotateY(${-side * 90}deg)`;

    // Jede sichtbare Kachel reagiert auf Hover und Klick, egal wie tief sie liegt.
    // Nur komplett unsichtbare Kacheln werden gesperrt.
    const interactive = opacity > 0.05;
    el.style.pointerEvents = interactive ? "auto" : "none";

    // Wird eine gehoverte Kachel unsichtbar, die Animation beenden
    if (!interactive && tile === hovered) setHovered(null);
  });

  updateHover();
}

/* =========================================================
   8) EINGABE: ändert nur das Ziel (target)
   ========================================================= */
let target  = 0;   // wohin der Tunnel soll
let current = 0;   // wo er gerade ist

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
  if (e.key === "ArrowDown" || e.key === " ") target += 300;
  if (e.key === "ArrowUp") target -= 300;
});

/* =========================================================
   9) ANIMATIONSSCHLEIFE: läuft nur, solange sich etwas bewegt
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

render(0);   // Startposition zeichnen


/* =========================================================
   LEISTE: Daten auf- und zuklappen
   ========================================================= */
const bar = document.getElementById("bar");
const barToggle = document.getElementById("barToggle");

function setBar(open) {
  bar.dataset.open = String(open);
  barToggle.setAttribute("aria-expanded", String(open));
}

barToggle.addEventListener("click", () => {
  setBar(bar.dataset.open !== "true");
});

// Escape schliesst die Leiste
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setBar(false);
});

// Beim Scrollen im Tunnel klappt sie zu, damit sie nicht im Weg ist
window.addEventListener("wheel", () => setBar(false), { passive: true });
tunnel.addEventListener("touchmove", () => setBar(false), { passive: true });