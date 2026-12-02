// Generates the static portfolio pages. Run: node build.js <siteDir>
const fs = require("fs");
const path = require("path");
const V = Date.now().toString(36); // cache-buster, changes on every build
const OUT = process.argv[2];
const w = (f, s) => { fs.mkdirSync(path.dirname(path.join(OUT, f)), { recursive: true }); fs.writeFileSync(path.join(OUT, f), s); };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const CORNER_TEXT = `Corner shops are small reflections of urban life, shaped by local culture, visual identity and everyday encounters. For two weeks in London, 20 students each studied a different shop in detail, using a variety of methods. At the same time, eight of us, the rovers, were constantly on the move and visited every shop once. My concept is based on a travel journal that the rovers continued to fill, so that each shop ended up with eight different reactions. The book guides readers through its pages the way you walk through a corner shop: first the facade at different times of day, then the entrance, the selection of goods, the shop owner and finally the exit.`;

// ---- the ten projects (edit texts here, then re-run) ----
const P = [
  { slug: "around-the-corner", title: "Around the corner", giant: ["Around", "Corner"], year: 2026, format: "124mm x 235mm", tools: "Indesign,<br>Photography", type: "Book", collab: "In collaboration<br>with the<br>Fachklasse Grafik<br>Luzern.",
    sub: "The little things", text: [CORNER_TEXT], cover: "img/corner-spread.jpg", gallery: ["img/corner-page.jpg", "img/corner-spread.jpg", "img/corner-owner.jpg"], color: ["#cfd3cf", "#2f6f68"] },
  { slug: "blickwechsel", title: "Blickwechsel", giant: ["Blick", "Wechsel"], year: 2026, format: "124mm x 235mm", tools: "Indesign,<br>Photography", type: "Book", collab: "In collaboration<br>with the Students<br>of Fachklasse<br>Grafik Luzern.",
    sub: "I’m perfect", text: [CORNER_TEXT], cover: "img/corner-owner.jpg", gallery: ["img/corner-spread.jpg", "img/corner-owner.jpg", "img/corner-page.jpg"], color: ["#d6d6d2", "#1b1b1b"] },
  { slug: "drehen", title: "Drehen", giant: ["Drehen"], year: 2025, format: "210mm x 297mm", tools: "Indesign,<br>Typography", type: "Editorial", collab: "Fachklasse<br>Grafik Luzern.",
    sub: "Turn it around", text: ["Drehen is a typographic booklet about rotation. One word, repeated until it stops being a word and becomes a texture. Every spread asks the reader to physically turn the publication, so reading becomes a movement of the hands as much as of the eyes.", "The bright orange cover carries the word in tone-on-tone type: visible from close up, almost invisible from a distance."], cover: "img/drehen-cover.jpg", gallery: ["img/drehen-cover.jpg"], color: ["#ff4a0d", "#e23a00"] },
  { slug: "abdruck", title: "Abdruck", giant: ["Abdruck"], year: 2025, format: "297mm x 420mm", tools: "Stamp print,<br>Charcoal", type: "Print", collab: "Workshop at the<br>Fachklasse<br>Grafik Luzern.",
    sub: "Pressure and trace", text: ["Abdruck explores what is left behind when something presses against paper. Hand-cut letter stamps in red meet rubbed charcoal surfaces; the paper is folded, creased and printed again until letters and texture can no longer be separated.", "The result is a series of large sheets where the process stays readable: every mistake is a trace, every trace is part of the type."], cover: "img/stamp-spread.jpg", gallery: ["img/stamp-spread.jpg"], color: ["#e9e5df", "#d1394b"] },
  { slug: "rover-journal", title: "Rover Journal", giant: ["Rover", "Journal"], year: 2026, format: "148mm x 210mm", tools: "Handwriting,<br>Collage", type: "Journal", collab: "With the eight<br>rovers of the<br>London trip.",
    sub: "Eight reactions", text: ["While the other students each stayed with a single shop, the rovers moved through the whole city and visited every shop once. This journal travelled with them. Each rover added a handwritten reaction, a sketch or a found object, so every shop ended up with eight different voices.", "The journal became the raw material for the book Around the corner."], cover: "img/corner-page.jpg", gallery: ["img/corner-page.jpg", "img/corner-spread.jpg"], color: ["#dcdcd8", "#3a3a3a"] },
  { slug: "schriftmuster", title: "Schriftmuster", giant: ["Schrift", "Muster"], year: 2025, format: "170mm x 240mm", tools: "Glyphs,<br>Indesign", type: "Type specimen", collab: "Fachklasse<br>Grafik Luzern.",
    sub: "Aa to Zz", text: ["A specimen for a self-drawn display typeface. The booklet shows the alphabet at every size from 6 to 600 points, and tests the letters in headlines, numbers and short texts about the city of Luzern.", "Placeholder text — replace with your own project description."], cover: "img/schriftmuster.svg", color: ["#2340ff", "#ffffff"] },
  { slug: "laerm", title: "Lärm", giant: ["Lärm"], year: 2025, format: "F4 Poster", tools: "Illustrator,<br>Screen print", type: "Poster series", collab: "For the Südpol<br>Luzern.",
    sub: "Loud on the wall", text: ["A series of three screen-printed posters for a noise and experimental music evening. The letters are stretched and stacked until they vibrate like sound.", "Placeholder text — replace with your own project description."], cover: "img/laerm.svg", color: ["#d8ff3d", "#0b0b0b"] },
  { slug: "fanzine-03", title: "Fanzine 03", giant: ["Fanzine", "03"], year: 2024, format: "A5, 24 pages", tools: "Photocopy,<br>Collage", type: "Zine", collab: "Self-published.",
    sub: "Cut, copy, paste", text: ["The third issue of a small self-published zine. Photocopied collages, interviews with friends and a centre spread that unfolds into a poster.", "Placeholder text — replace with your own project description."], cover: "img/fanzine.svg", color: ["#111111", "#ff7ac8"] },
  { slug: "kalender-2027", title: "Kalender 2027", giant: ["Kalender", "2027"], year: 2026, format: "300mm x 420mm", tools: "Indesign,<br>Risograph", type: "Calendar", collab: "Fachklasse<br>Grafik Luzern.",
    sub: "Twelve grids", text: ["A wall calendar in which each month is built on a different grid. The numbers stay the same, the system changes, and so the year becomes a small study in layout.", "Placeholder text — replace with your own project description."], cover: "img/kalender.svg", color: ["#f1ead8", "#e0301e"] },
  { slug: "signet", title: "Signet", giant: ["Signet"], year: 2024, format: "Identity", tools: "Illustrator,<br>Branding", type: "Identity", collab: "For a local<br>bakery.",
    sub: "A small round mark", text: ["A visual identity for a small neighbourhood bakery: a round signet that works as a stamp on paper bags, as a sticker and as a sign above the door.", "Placeholder text — replace with your own project description."], cover: "img/signet.svg", color: ["#c9c2f2", "#2b1f6b"] },
];

// ---- placeholder pictures (SVG) ----
const coverSvg = {
  schriftmuster: ([bg, fg]) => `<rect width="600" height="800" fill="${bg}"/><text x="40" y="560" font-family="Georgia, serif" font-size="520" fill="${fg}" letter-spacing="-20">Aa</text><text x="44" y="70" font-family="Helvetica, Arial" font-weight="700" font-size="26" fill="${fg}">SCHRIFTMUSTER</text><text x="44" y="760" font-family="Helvetica, Arial" font-size="22" fill="${fg}">6 — 600 pt</text>`,
  laerm: ([bg, fg]) => `<rect width="600" height="800" fill="${bg}"/>${[0, 1, 2, 3, 4].map((i) => `<text x="300" y="${200 + i * 150}" text-anchor="middle" font-family="Impact, Haettenschweiler, Arial Narrow Bold, sans-serif" font-size="${190 + i * 12}" fill="${fg}" transform="scale(1,${1 + i * 0.07})" opacity="${1 - i * 0.12}">LÄRM</text>`).join("")}`,
  fanzine: ([bg, fg]) => `<rect width="600" height="800" fill="${bg}"/><circle cx="300" cy="360" r="230" fill="${fg}"/><text x="300" y="470" text-anchor="middle" font-family="Impact, Arial Black, sans-serif" font-size="300" fill="${bg}">03</text><text x="40" y="760" font-family="Courier New, monospace" font-size="30" fill="${fg}">FANZINE / CUT COPY PASTE</text>`,
  kalender: ([bg, fg]) => `<rect width="600" height="800" fill="${bg}"/><text x="40" y="190" font-family="Helvetica, Arial" font-weight="700" font-size="150" fill="${fg}">2027</text>${Array.from({ length: 35 }, (_, i) => `<text x="${50 + (i % 7) * 75}" y="${300 + Math.floor(i / 7) * 95}" font-family="Helvetica, Arial" font-size="${i % 9 === 0 ? 64 : 34}" fill="${fg}" opacity="${i % 9 === 0 ? 1 : 0.55}">${(i % 31) + 1}</text>`).join("")}`,
  signet: ([bg, fg]) => `<rect width="600" height="800" fill="${bg}"/><circle cx="300" cy="380" r="200" fill="none" stroke="${fg}" stroke-width="22"/><circle cx="300" cy="380" r="90" fill="${fg}"/><path id="c" d="M300,380 m-150,0 a150,150 0 1,1 300,0" fill="none"/><text font-family="Helvetica, Arial" font-weight="700" font-size="30" letter-spacing="8" fill="${fg}"><textPath href="#c" startOffset="50%" text-anchor="middle">BÄCKEREI · LUZERN</textPath></text><text x="300" y="720" text-anchor="middle" font-family="Helvetica, Arial" font-size="24" fill="${fg}">SIGNET</text>`,
};
const svg = (wd, ht, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${wd}" height="${ht}" viewBox="0 0 ${wd} ${ht}">${body}</svg>\n`;
for (const p of P) {
  const key = p.cover.match(/img\/(\w+)\.svg/);
  if (key) w(p.cover, svg(600, 800, coverSvg[key[1]](p.color)));
}
// detail pictures for every project: a spread, a close-up page, a mock-up
const textLines = (x, y, wd, n, col) => Array.from({ length: n }, (_, i) => `<rect x="${x}" y="${y + i * 16}" width="${i % 6 === 5 ? wd * 0.55 : wd}" height="6" fill="${col}" opacity="0.35"/>`).join("");
const details = (p, i) => {
  const [a, b] = p.color;
  const paper = "#f3f2ee";
  const label = (x, y) => `<text x="${x}" y="${y}" font-family="Helvetica, Arial" font-size="15" fill="#888">Placeholder · ${esc(p.title)} · Bild 0${i + 2}</text>`;
  if (i === 0) // open spread
    return svg(1100, 800, `<rect width="1100" height="800" fill="#e2e2e0"/><rect x="50" y="60" width="500" height="680" fill="${paper}"/><rect x="550" y="60" width="500" height="680" fill="#fbfaf7"/><rect x="90" y="110" width="420" height="330" fill="${a}"/><text x="90" y="520" font-family="Impact, Arial Narrow, sans-serif" font-size="70" fill="${b === "#ffffff" ? a : b}">${esc(p.title.toUpperCase())}</text>${textLines(590, 120, 420, 26, "#000")}${textLines(90, 560, 420, 9, "#000")}${label(60, 780)}`);
  if (i === 1) // single page close-up
    return svg(600, 800, `<rect width="600" height="800" fill="${paper}"/><rect x="0" y="0" width="600" height="470" fill="${a}"/><circle cx="420" cy="230" r="120" fill="${b}" opacity="0.85"/>${textLines(50, 520, 500, 13, "#000")}${label(50, 775)}`);
  // mock-up on the table
  return svg(900, 800, `<rect width="900" height="800" fill="#cfcfcb"/><g transform="rotate(-8 450 400)"><rect x="235" y="120" width="430" height="570" fill="#000" opacity="0.18" transform="translate(16 18)"/><rect x="235" y="120" width="430" height="570" fill="${a}"/><text x="265" y="640" font-family="Impact, Arial Narrow, sans-serif" font-size="64" fill="${b}">${esc(p.title.toUpperCase())}</text></g>${label(40, 775)}`);
};
for (const p of P) {
  p.gallery = [...(p.gallery || [p.cover])];
  for (let i = 0; i < 3; i++) {
    const f = `img/${p.slug}-detail-${i + 1}.svg`;
    w(f, details(p, i));
    p.gallery.push(f);
  }
  if (!p.gallery.includes(p.cover)) p.gallery.unshift(p.cover);
}

// ---- shared bits ----
const head = (title, depth, desc = "Ann-Robin Egli — graphic design student from Switzerland. Books, editorial design, typography and photography.") => {
  const r = "../".repeat(depth);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23ececec'/%3E%3Ctext x='50' y='78' font-family='Impact,Arial Black' font-size='80' text-anchor='middle'%3EA%3C/text%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@500;600;700&family=League+Gothic&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${r}css/style.css?v=${V}">
</head>`;
};
const nav = (depth, current) => {
  const r = "../".repeat(depth);
  return `<nav class="nav" aria-label="Main">
  <a href="${r}index.html"${current === "gallery" ? ' aria-current="page"' : ""}>Gallery</a>
  <a href="${r}about.html"${current === "about" ? ' aria-current="page"' : ""}>About me</a>
</nav>`;
};
const foot = (depth) => {
  const r = "../".repeat(depth);
  return `<footer class="foot">
  <span>© <span data-year>2026</span> Ann-Robin Egli</span>
  <a href="${r}library.html">Archive</a>
  <a href="${r}about.html">About me</a>
  <a href="mailto:ar.egli@gmx.ch">ar.egli@gmx.ch</a>
  <a href="https://www.instagram.com/r3d_sketch/" target="_blank" rel="noopener">Instagram</a>
</footer>`;
};
const giant = (lines, fit) => `<h1 class="giant" aria-hidden="true"${fit ? ` data-fit="${fit}"` : ""}>${lines.map((l) => `<span>${esc(l)}</span>`).join("")}</h1>`;
const pad = (n) => String(n).padStart(2, "0");

// ---- js/projects.js (data for the home stream) ----
w("js/projects.js", `/* The 10 projects shown on the home page. Order = order of the cards. */\nwindow.PROJECTS = ${JSON.stringify(P.map((p) => ({ title: p.title, url: `projects/${p.slug}.html`, cover: p.cover })), null, 2)};\n`);

// ---- project pages ----
P.forEach((p, i) => {
  const next = P[(i + 1) % P.length];
  const prev = P[(i - 1 + P.length) % P.length];
  const html = `${head(`${p.title} — Ann-Robin Egli`, 1, `${p.title} (${p.year}) — ${p.type} by Ann-Robin Egli.`)}
<body>
${nav(1)}

<main>
  <section class="project-hero" data-gallery>
    ${giant(p.giant, p.giant.length > 1 ? 0.8 : 0.9)}
    <div class="gallery">
      <div class="gallery__track" tabindex="0" aria-label="Pictures of ${esc(p.title)}, scroll sideways">
${p.gallery.map((src, k) => `        <figure class="gallery__item"><img src="../${src}" alt="${esc(p.title)} — picture ${k + 1}" ${k > 2 ? 'loading="lazy" ' : ""}draggable="false"></figure>`).join("\n")}
      </div>
    </div>
    <div class="gallery__ui">
      <span class="gallery__count">01 / ${pad(p.gallery.length)}</span>
      <span class="gallery__progress"><i></i></span>
      <span class="gallery__btns">
        <button class="btn-round" data-prev aria-label="Previous picture">←</button>
        <button class="btn-round" data-next aria-label="Next picture">→</button>
      </span>
    </div>
  </section>

  <article class="text-page">
    <h2 class="text-page__title">${esc(p.title)}</h2>
    <div class="meta-l">
      <p>${p.year}</p>
      <p>${esc(p.format)}</p>
      <p>${p.tools}</p>
    </div>
    <div class="meta-r">
      <p>${p.collab}</p>
    </div>
    <div class="text-page__body">
      <h2>${esc(p.sub)}</h2>
${p.text.map((t) => `      <p>${esc(t)}</p>`).join("\n")}
    </div>
  </article>

  <a class="next" href="${next.slug}.html">
    <span class="next__label"><span>Next project — ${pad(((i + 1) % P.length) + 1)} / ${pad(P.length)}</span><span>→</span></span>
    <span class="next__title">${esc(next.title)}</span>
    <img class="next__thumb" src="../${next.cover}" alt="" loading="lazy">
  </a>
</main>

${foot(1)}
<script src="../js/main.js?v=${V}"></script>
</body>
</html>
`;
  w(`projects/${p.slug}.html`, html);
});

// ---- home ----
w("index.html", `${head("Ann-Robin Egli — Graphic Design Portfolio", 0)}
<body>
${nav(0, "gallery")}
<main class="home">
  ${giant(["Ann-Robin"])}
  <h2 class="sr-only">Ann-Robin Egli — selected projects</h2>
  <div class="stage" data-stage>
    <div class="stage__inner"></div>
  </div>
  <div class="home__foot">
    <span><strong>Ann-Robin Egli</strong> — Graphic design student, Luzern (CH)</span>
    <span>Scroll to browse · Click a picture to open the project · <a href="library.html" style="pointer-events:auto;text-decoration:underline">All ${P.length} projects</a></span>
  </div>
</main>
<script src="js/projects.js?v=${V}"></script>
<script src="js/main.js?v=${V}"></script>
</body>
</html>
`);

// ---- library ----
w("library.html", `${head("Archive — Ann-Robin Egli", 0)}
<body>
${nav(0, "library")}
<main class="library">
  ${giant(["Archive"])}
  <div class="library__head"><span>Selected work, ${P[P.length - 1].year}–${P[0].year}</span><span>${pad(P.length)} projects</span></div>
  <ul class="list">
${P.map((p, i) => `    <li><a href="projects/${p.slug}.html" data-img="${p.cover}">
      <img class="list__thumb" src="${p.cover}" alt="" loading="lazy">
      <span class="list__no">${pad(i + 1)}</span>
      <span class="list__title">${esc(p.title)}</span>
      <span class="list__type">${esc(p.type)}</span>
      <span class="list__year">${p.year}</span>
    </a></li>`).join("\n")}
  </ul>
  <div class="preview" aria-hidden="true"><img alt=""></div>
</main>
${foot(0)}
<script src="js/main.js?v=${V}"></script>
</body>
</html>
`);

// ---- about ----
w("about.html", `${head("About me — Ann-Robin Egli", 0)}
<body>
${nav(0, "about")}
<main>
  <section class="about-hero">
    <img src="img/about-hero.jpg" alt="Ann-Robin Egli sitting on the floor, hugging one knee">
    <h1 class="sr-only">About me</h1>
    <div class="giant about-giant" aria-hidden="true"><span>About me</span></div>
    <p class="about-hero__text">My name is Ann-Robin Egli. I am a 19 year old graphic design student from Switzerland, currently at the Fachklasse Grafik in Luzern. I love books, printed matter and the little things in everyday life: corner shops, handwritten signs, stamps and leftovers. In my work I combine editorial design, typography and photography.</p>
    <dl class="about-hero__contact">
      <dt>Mail:</dt><dd><a href="mailto:ar.egli@gmx.ch">ar.egli@gmx.ch</a></dd>
      <dt>Instagram:</dt><dd><a href="https://www.instagram.com/r3d_sketch/" target="_blank" rel="noopener">@r3d_sketch Design</a></dd>
    </dl>
  </section>

  <section class="about-more">
    <div>
      <h2>Education</h2>
      <ul>
        <li><span>Fachklasse Grafik Luzern</span><span>now</span></li>
        <li><span>London study trip, corner shops</span><span>2026</span></li>
      </ul>
    </div>
    <div>
      <h2>Tools</h2>
      <ul>
        <li><span>InDesign</span><span>Editorial</span></li>
        <li><span>Photoshop, Illustrator</span><span>Image &amp; Vector</span></li>
        <li><span>Photography</span><span>Analog &amp; digital</span></li>
        <li><span>Print</span><span>Stamp, Riso, Screen</span></li>
      </ul>
    </div>
    <div>
      <h2>Projects</h2>
      <ul>
${P.map((p) => `        <li><a href="projects/${p.slug}.html">${esc(p.title)}</a><span>${p.year}</span></li>`).join("\n")}
      </ul>
    </div>
  </section>
</main>
${foot(0)}
<script src="js/main.js?v=${V}"></script>
</body>
</html>
`);
console.log("built", P.length, "projects");
