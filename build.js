// Generates the static portfolio pages. Run: node build.js <siteDir>
const fs = require("fs");
const path = require("path");
const V = Date.now().toString(36); // cache-buster, changes on every build
const OUT = process.argv[2];
const w = (f, s) => { fs.mkdirSync(path.dirname(path.join(OUT, f)), { recursive: true }); fs.writeFileSync(path.join(OUT, f), s); };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const CORNER_TEXT = `Corner shops are small reflections of urban life, shaped by local culture, visual identity and everyday encounters. For two weeks in London, 20 students each studied a different shop in detail, using a variety of methods. At the same time, eight of us, the rovers, were constantly on the move and visited every shop once. My concept is based on a travel journal that the rovers continued to fill, so that each shop ended up with eight different reactions. The book guides readers through its pages the way you walk through a corner shop: first the facade at different times of day, then the entrance, the selection of goods, the shop owner and finally the exit.`;

// ---- the ten projects (edit texts here, then re-run) ----
// title = big name, kind = course / module, sub = short line above the description
const W = (prefix, nums) => nums.map((n) => `img/work/${prefix}-${n}.webp`);
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const TODO = "Placeholder text — replace with your own project description.";
const P = [
  { slug: "torque", title: "Torque", kind: "Motion Graphics", giant: ["Torque"], year: 2025, format: "Motion", tools: "After Effects,<br>Typography", collab: "Fachklasse<br>Grafik Luzern.",
    sub: "Type set in motion.", text: ["Torque is a study in rotation. One word, turned again and again until it stops being a word and becomes movement and texture.", TODO], cover: "img/drehen-cover.jpg", gallery: ["img/drehen-cover.jpg"], placeholder: true, color: ["#ff4a0d", "#1b1b1b"] },
  { slug: "im-perfect", title: "Im/perfect", kind: "Blickwechsel", giant: ["Im/perfect"], year: 2026, format: "Newspaper", tools: "Indesign,<br>Photography", collab: "In collaboration<br>with the Students<br>of Fachklasse<br>Grafik Luzern.",
    sub: "Rethinking beauty ideals.", text: [TODO], cover: "img/covers/im-perfect.jpg", gallery: W("bw-rep", range(1, 5)) },
  { slug: "cornerstones", title: "Cornerstones", kind: "London", giant: ["Corner", "stones"], year: 2026, format: "124mm x 235mm", tools: "Indesign,<br>Photography", collab: "In collaboration<br>with the<br>Fachklasse Grafik<br>Luzern.",
    sub: "Stories of London’s cornershops.", text: [CORNER_TEXT], cover: "img/covers/cornerstones.png", gallery: [...W("lon-rep", ["01", "02"]), ...W("lon-rep", range(1, 17))] },
  { slug: "out-of-norm", title: "Out of Norm", kind: "Paris Vorprojekt", giant: ["Out of", "Norm"], year: 2026, format: "Booklet", tools: "Indesign,<br>Photography", collab: "Fachklasse<br>Grafik Luzern.",
    sub: "Breaking DIN standards playfully.", text: [TODO], cover: "img/covers/out-of-norm.jpg", gallery: W("norm-rep", range(1, 7)) },
  { slug: "between-the-lines", title: "Between the Lines", kind: "Typozine", giant: ["Between", "the Lines"], year: 2025, format: "Zine", tools: "Indesign,<br>Letterpress", collab: "Fachklasse<br>Grafik Luzern.",
    sub: "Leading, made visible.", text: [TODO], cover: "img/covers/between-the-lines.png", gallery: W("zab-rep", range(1, 5)) },
  { slug: "polyphony", title: "Polyphony", kind: "Master Abschluss", giant: ["Polyphony"], year: 2026, format: "Poster series", tools: "Illustrator,<br>Print", collab: "Fachklasse<br>Grafik Luzern.",
    sub: "Torn layers, many voices.", text: [TODO], cover: "img/covers/polyphony.jpg", gallery: W("ma-rep", range(1, 9)) },
  { slug: "beneath-the-surface", title: "Beneath the Surface", kind: "Lutz Woche", giant: ["Beneath", "the Surface"], year: 2026, format: "Information design", tools: "Illustrator,<br>Indesign", collab: "Fachklasse<br>Grafik Luzern.",
    sub: "Biodiversity shapes soil temperature.", text: [TODO], cover: "img/beneath-the-surface.svg", placeholder: true, color: ["#3b2a1e", "#e9dcc4"] },
  { slug: "unwrapped", title: "Unwrapped", kind: "Bildwelten", giant: ["Unwrapped"], year: 2025, format: "Packaging", tools: "Photoshop,<br>Illustrator", collab: "Fachklasse<br>Grafik Luzern.",
    sub: "Packaging codes, broken.", text: [TODO], cover: "img/unwrapped.svg", placeholder: true, color: ["#f2f0ea", "#e4002b"] },
  { slug: "center-of-gravity", title: "Center of Gravity", kind: "Würfel", giant: ["Center of", "Gravity"], year: 2025, format: "Animation", tools: "Layout,<br>Animation", collab: "Fachklasse<br>Grafik Luzern.",
    sub: "Layout guides perception.", text: [TODO], cover: "img/covers/center-of-gravity.jpg", gallery: range(1, 4).map((n) => `img/work/wurf-clip-${n}.mp4`) },
  { slug: "around-the-clock", title: "Around the Clock", kind: "Foto/Layout", giant: ["Around", "the Clock"], year: 2025, format: "Magazine", tools: "Indesign,<br>Photography", collab: "Fachklasse<br>Grafik Luzern.",
    sub: "One day, many eyes.", text: [TODO], cover: "img/covers/around-the-clock.jpg", gallery: W("lay-rep", range(1, 6)) },
];
P.forEach((p) => (p.type = p.kind));

// The Würfel videos have a black frame where the photo was transparent (videos can't be).
// Measured size of each video and how much black to cut off: [width, height, left, top, right, bottom]
const VIDEO_CROP = {
  "wurf-clip-1.mp4": [1018, 1000, 34, 20, 34, 24],
  "wurf-clip-2.mp4": [968, 1000, 50, 48, 54, 68],
  "wurf-clip-3.mp4": [998, 1000, 36, 60, 66, 38],
  "wurf-clip-4.mp4": [1014, 1000, 42, 28, 40, 36],
};
// The photos are cut out but still have empty transparent space around the object.
// img/work/crops.json says where the object sits in each photo, so the page can show just the object.
let PHOTO_CROP = {};
try { PHOTO_CROP = JSON.parse(fs.readFileSync(path.join(OUT, "img/work/crops.json"), "utf8")); } catch (e) {}
// show only the [left, top, right, bottom] part of a W x H picture, at the row's height
const croppedStyle = ([W, H, l, t, r, b]) => {
  const cw = W - l - r, ch = H - t - b, pc = (v) => +(v * 100).toFixed(3) + "%";
  return { fig: `aspect-ratio:${cw}/${ch}`, media: `width:${pc(W / cw)};height:${pc(H / ch)};left:${pc(-l / cw)};top:${pc(-t / ch)}` };
};
const imageFigure = (src, alt, lazy) => {
  const c = PHOTO_CROP[src.split("/").pop()];
  const img = (style) => `<img src="../${src}" alt="${alt}" ${lazy ? 'loading="lazy" ' : ""}draggable="false"${style ? ` style="${style}"` : ""}>`;
  if (!c) return `<figure class="gallery__item">${img()}</figure>`;
  const st = croppedStyle(c);
  return `<figure class="gallery__item gallery__item--crop" style="${st.fig}">${img(st.media)}</figure>`;
};
const videoFigure = (src, label) => {
  const c = VIDEO_CROP[src.split("/").pop()];
  if (!c) return `<figure class="gallery__item gallery__item--video"><video src="../${src}" autoplay muted loop playsinline preload="auto" aria-label="${label}"></video></figure>`;
  const [W, H, l, t, r, b] = c.map((v, i) => (i < 2 ? v : v + 3)); // 3px extra for the soft edge
  const cw = W - l - r, ch = H - t - b, pc = (v) => +(v * 100).toFixed(3) + "%";
  return `<figure class="gallery__item gallery__item--video" style="aspect-ratio:${cw}/${ch}"><video src="../${src}" style="width:${pc(W / cw)};height:${pc(H / ch)};left:${pc(-l / cw)};top:${pc(-t / ch)}" autoplay muted loop playsinline preload="auto" aria-label="${label}"></video></figure>`;
};

// ---- placeholder pictures (SVG) ----
const coverSvg = (p) => { const [bg, fg] = p.color; return `<rect width="600" height="800" fill="${bg}"/>${p.giant.map((l, i) => `<text x="40" y="${420 + i * 130}" font-family="Impact, Haettenschweiler, Arial Narrow Bold, sans-serif" font-size="${Math.min(130, Math.floor(900 / l.length))}" fill="${fg}">${esc(l.toUpperCase())}</text>`).join("")}<text x="44" y="70" font-family="Helvetica, Arial" font-weight="700" font-size="24" fill="${fg}">${esc(p.kind.toUpperCase())}</text><text x="44" y="760" font-family="Helvetica, Arial" font-size="20" fill="${fg}" opacity="0.7">Placeholder — pictures follow</text>`; };
const svg = (wd, ht, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${wd}" height="${ht}" viewBox="0 0 ${wd} ${ht}">${body}</svg>\n`;
for (const p of P) if (p.cover.endsWith(".svg")) w(p.cover, svg(600, 800, coverSvg(p)));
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
  if (!p.placeholder) continue;          // real pictures: no placeholder details
  if (!p.color) p.color = ["#cfd3cf", "#1b1b1b"];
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
${p.gallery.map((src, k) => src.endsWith(".mp4")
  ? `        ${videoFigure(src, `${esc(p.title)} — animation ${k + 1}`)}`
  : `        ${imageFigure(src, `${esc(p.title)} — picture ${k + 1}`, k > 2)}`).join("\n")}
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
      <p>${esc(p.kind)}</p>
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
  <div class="library__head"><span>Selected work, ${Math.min(...P.map((p) => p.year))}–${Math.max(...P.map((p) => p.year))}</span><span>${pad(P.length)} projects</span></div>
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
