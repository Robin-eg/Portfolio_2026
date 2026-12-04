// Generates the static portfolio pages. Run: node build.js <siteDir>
const fs = require("fs");
const path = require("path");
const V = Date.now().toString(36); // cache-buster, changes on every build
const OUT = process.argv[2];
const w = (f, s) => { fs.mkdirSync(path.dirname(path.join(OUT, f)), { recursive: true }); fs.writeFileSync(path.join(OUT, f), s); };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const CORNER_TEXT = `Corner shops are small reflections of urban life, shaped by local culture, visual identity and everyday encounters. For two weeks in London, 20 students each studied a different shop in detail, using a variety of methods. At the same time, eight of us, the rovers, were constantly on the move and visited every shop once. My concept is based on a travel journal that the rovers continued to fill, so that each shop ended up with eight different reactions. The book guides readers through its pages the way you walk through a corner shop: first the facade at different times of day, then the entrance, the selection of goods, the shop owner and finally the exit.`;

// ---- the projects (edit texts here, then re-run) ----
// title = big name, kind = course / module, sub = short line above the description
const W = (prefix, nums) => nums.map((n) => `img/work/${prefix}-${n}.webp`);
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const TODO = "Placeholder text — replace with your own project description.";
const P = [
  { slug: "im-perfect", title: "Im/perfect", kind: "Blickwechsel", giant: ["Im/perfect"], year: 2026, format: "Poster, Animation", tools: "Photography,<br>Photomontage", collab: "In collaboration<br>with the students<br>of Fachklasse<br>Grafik Luzern.",
    sub: "Rethinking beauty ideals.", text: ["This project is about insecurities and how we see perfection. I photographed a friend in several series and distorted her skin, nose and eyes. For the poster and animation I worked with the idea of stamping, of labelling people. Most of us carry prejudices and label others by their looks, often without noticing. To show this, I used photomontage to burn the words \"Schön genug\" (\"beautiful enough\") into her cheek, the way a cow is branded with a hot iron. The image is meant to be unsettling. It asks how we are judged by our appearance and how we judge others in return."], cover: "img/covers/im-perfect.jpg", gallery: ["img/work/imp-poster.jpg", "img/work/imp-erase.mp4", "img/work/imp-flip.mp4", ...W("bw-rep", range(1, 5))] },
  { slug: "cornerstones", title: "Around the Corner", kind: "London", giant: ["Around", "the Corner"], year: 2026, format: "124 × 235 mm", tools: "InDesign,<br>Photography", collab: "In collaboration<br>with the<br>Fachklasse Grafik<br>Luzern.",
    sub: "Stories of London’s corner shops.", text: ["Corner shops are small reflections of city life, shaped by local culture, their own look and everyday encounters. For two weeks in London, 20 students each studied one shop using different methods. Eight of us, the rovers, were on the move the whole time and visited every shop once. My concept is based on a travel journal the rovers kept adding to, so each shop ended up with eight different reactions. The book works like a visit to the shop: first the facade at different times of day, then the entrance, the goods, the owner and finally the exit. The longer texts by the 20 students run vertically as the main text, with some rover notes set horizontally and the rest placed freely. Since every rover wrote by hand, the book carries many voices."], cover: "img/covers/cornerstones.jpg", gallery: [...W("lon-rep", ["01", "02"]), ...W("lon-rep", range(1, 17))] },
  { slug: "out-of-norm", title: "Out of Norm", kind: "Paris Vorprojekt", giant: ["Out of", "Norm"], year: 2025, format: "Booklet", tools: "Collage,<br>InDesign", collab: "Fachklasse<br>Grafik Luzern.",
    sub: "Breaking DIN standards playfully.", text: ["Standards quietly govern the most ordinary things in our lives, and that is what caught my interest. In this preliminary project I looked at German DIN standards, the rules behind objects we hardly ever think about. From different images I made collages that deliberately break these standards. Next to them I placed the technical specifications of the actual DIN standards. Strict regulation meets visual disorder, and the work lives off that contradiction. Looking at the pages, you might see the most unremarkable parts of everyday life a little differently."], cover: "img/covers/out-of-norm.jpg", gallery: W("norm-rep", range(1, 7)) },
  { slug: "between-the-lines", title: "Between the Lines", kind: "Typozine", giant: ["Between", "the Lines"], year: 2025, format: "Zine, 4 pages", tools: "InDesign,<br>Letterpress", collab: "Group zine,<br>Fachklasse<br>Grafik Luzern.",
    sub: "Leading, made visible.", text: ["In this project several students each designed a four-page layout focused on typography. My group’s topic was line spacing and leading, and I wanted to handle it purely through type. The technical facts are on the first and last pages. The double-page spread in the middle shows the information boldly: white sans-serif type on black, a deliberately hard contrast. All contributions on the same topic were then bound into a zine. As a group we also set the cover by hand in letterpress, which gives the booklet a physical quality that suits the subject."], cover: "img/covers/between-the-lines.jpg", gallery: W("zab-rep", range(1, 5)) },
  { slug: "polyphony", title: "Polyphony", kind: "Master Abschluss", giant: ["Polyphony"], year: 2026, format: "Poster series", tools: "Analogue,<br>Torn paper", collab: "Fachklasse<br>Grafik Luzern.",
    sub: "Torn layers, many voices.", text: ["Every final concert rests on a huge amount of work the audience never sees. With this project I wanted to show how much music students put into their Master’s degree. I worked entirely analogue and built the piece from several layers, each standing for a different stage of their training. I tore these layers, laid them over one another and put them back together. This shows how the students work together before anything reaches the stage. The torn edges are a reminder that a concert is never just one moment. It is the result of many years."], cover: "img/covers/polyphony.jpg", gallery: ["img/work/ma-poster.jpg", "img/work/ma-animation.mp4", ...W("ma-rep", [1, 3, 4, 5, 6, 7, 8, 9])] },
  { slug: "unwrapped", title: "Unwrapped", kind: "Bildwelten", giant: ["Unwrapped"], year: 2025, format: "Image series", tools: "Photoshop,<br>Illustrator", collab: "Fachklasse<br>Grafik Luzern.",
    sub: "Packaging codes, broken.", text: ["This project looks at the typical shapes of different drinks. I wanted to find out how well we recognise a product by its shape alone, so I showed each drink in several ways. First as we know it from everyday life. Then reduced to a black and white silhouette. In the next version only the simplified label is left. Another one shows the ingredients, because many people don’t really know what they are drinking. Finally I swapped the products: the bottle keeps its shape but takes on the design of another well-known drink. It shows how closely our perception is tied to familiar shapes, and how easily it can be fooled."], cover: "img/covers/unwrapped.jpg", gallery: [...range(1, 6).map((n) => `img/work/unwrapped-${n}.jpg`), "img/work/unwrapped-clip.mp4"] },
  { slug: "center-of-gravity", title: "Center of Gravity", kind: "Würfel", giant: ["Center of", "Gravity"], year: 2024, format: "Image sequences", tools: "Layout,<br>Animation", collab: "Fachklasse<br>Grafik Luzern.",
    sub: "Layout guides perception.", text: ["In this project I tested how position and size change a layout. I designed several sequences of five images, using only black and white squares. I rotated them, split them diagonally into triangles and layered them. I also worked with negative space, so the empty areas mattered as much as the filled ones. Because I kept moving, scaling and rotating the same shapes from one image to the next, I could see exactly what a single change does. Often a small shift was enough to make the whole composition read differently. With just two colours and simple geometric shapes, this became especially clear."], cover: "img/covers/center-of-gravity.jpg", gallery: range(1, 4).map((n) => `img/work/wurf-clip-${n}.mp4`) },
  { slug: "around-the-clock", title: "Around the Clock", kind: "Foto/Layout", giant: ["Around", "the Clock"], year: 2025, format: "Book", tools: "InDesign,<br>Photography", collab: "After Christian<br>Marclay’s<br>The Clock.",
    sub: "One day, many eyes.", text: ["The starting point was Christian Marclay’s film The Clock. He edits countless film scenes showing a clock into a 24-hour film. Following this idea, each of us was given a time of day that followed on from the previous one. For it we wrote a story and planned a series of six images. From this material I designed a screenplay. A timeline runs down the right edge of every page through the whole book and links the images to their times. Together our stories make up a full day, much like the many fragments in Marclay’s film."], cover: "img/covers/around-the-clock.jpg", gallery: W("lay-rep", range(1, 6)) },
];
P.forEach((p) => (p.type = p.kind));

// ---- German versions (shown when a visitor switches the language to DE) ----
const DE = {
  "im-perfect": { format: "Plakat, Animation", tools: "Fotografie,<br>Fotomontage", collab: "In Zusammenarbeit<br>mit den Lernenden<br>der Fachklasse<br>Grafik Luzern.",
    sub: "Schönheitsideale neu denken.", text: ["In diesem Projekt geht es um Unsicherheiten und darum, wie wir Perfektion sehen. Ich habe eine Freundin in mehreren Serien fotografiert und ihre Haut, Nase und Augen verzerrt. Für das Plakat und die Animation habe ich mit der Idee des Stempelns gearbeitet, also damit, Menschen zu etikettieren. Die meisten von uns tragen Vorurteile mit sich und stempeln andere nach ihrem Aussehen ab, oft ohne es zu merken. Um das zu zeigen, habe ich mit einer Fotomontage die Worte «Schön genug» in ihre Wange eingebrannt, so wie man eine Kuh mit einem heissen Eisen brandmarkt. Das Bild soll verstören. Es fragt, wie wir nach unserem Aussehen beurteilt werden und wie wir selbst andere beurteilen."] },
  "cornerstones": { format: "124 × 235 mm", tools: "InDesign,<br>Fotografie", collab: "In Zusammenarbeit<br>mit der<br>Fachklasse Grafik<br>Luzern.",
    sub: "Geschichten aus Londons Corner Shops.", text: ["Corner Shops sind kleine Spiegel des Stadtlebens, geprägt von lokaler Kultur, ihrem eigenen Look und alltäglichen Begegnungen. Zwei Wochen lang untersuchten 20 Lernende in London je einen Laden mit verschiedenen Methoden. Acht von uns, die Rover, waren die ganze Zeit unterwegs und besuchten jeden Laden einmal. Mein Konzept basiert auf einem Reisetagebuch, das die Rover laufend ergänzten, sodass jeder Laden acht verschiedene Reaktionen erhielt. Das Buch funktioniert wie ein Besuch im Laden: zuerst die Fassade zu verschiedenen Tageszeiten, dann der Eingang, die Waren, der Besitzer und schliesslich der Ausgang. Die längeren Texte der 20 Lernenden laufen vertikal als Haupttext, einige Rover-Notizen sind horizontal gesetzt und der Rest ist frei platziert. Da jeder Rover von Hand schrieb, trägt das Buch viele Stimmen."] },
  "out-of-norm": { format: "Heft", tools: "Collage,<br>InDesign", collab: "Fachklasse<br>Grafik Luzern.",
    sub: "DIN-Normen spielerisch brechen.", text: ["Normen bestimmen still die gewöhnlichsten Dinge in unserem Leben, und genau das hat mein Interesse geweckt. In diesem Vorprojekt habe ich mich mit deutschen DIN-Normen beschäftigt, den Regeln hinter Gegenständen, über die wir kaum nachdenken. Aus verschiedenen Bildern habe ich Collagen gestaltet, die diese Normen bewusst brechen. Daneben stehen die technischen Angaben der tatsächlichen DIN-Normen. Strenge Regulierung trifft auf visuelle Unordnung, und von diesem Widerspruch lebt die Arbeit. Beim Betrachten der Seiten sieht man die unscheinbarsten Teile des Alltags vielleicht etwas anders."] },
  "between-the-lines": { format: "Zine, 4 Seiten", tools: "InDesign,<br>Buchdruck", collab: "Gruppen-Zine,<br>Fachklasse<br>Grafik Luzern.",
    sub: "Zeilenabstand, sichtbar gemacht.", text: ["In diesem Projekt gestalteten mehrere Lernende je ein vierseitiges Layout mit Fokus auf Typografie. Das Thema meiner Gruppe war der Zeilenabstand, und ich wollte es rein über die Schrift umsetzen. Die technischen Fakten stehen auf der ersten und der letzten Seite. Die Doppelseite in der Mitte zeigt die Information plakativ: weisse serifenlose Schrift auf Schwarz, ein bewusst harter Kontrast. Alle Beiträge zum gleichen Thema wurden anschliessend zu einem Zine gebunden. Als Gruppe haben wir zudem das Cover von Hand im Buchdruck gesetzt, was dem Heft eine haptische Qualität gibt, die zum Thema passt."] },
  "polyphony": { format: "Plakatserie", tools: "Analog,<br>Gerissenes Papier", collab: "Fachklasse<br>Grafik Luzern.",
    sub: "Zerrissene Schichten, viele Stimmen.", text: ["Hinter jedem Abschlusskonzert steckt enorm viel Arbeit, die das Publikum nie sieht. Mit diesem Projekt wollte ich zeigen, wie viel Musikstudierende in ihren Master stecken. Ich habe vollständig analog gearbeitet und das Werk aus mehreren Schichten aufgebaut, die je für eine andere Phase ihrer Ausbildung stehen. Diese Schichten habe ich zerrissen, übereinandergelegt und wieder zusammengesetzt. So wird sichtbar, wie die Studierenden zusammenarbeiten, bevor etwas auf die Bühne kommt. Die gerissenen Kanten erinnern daran, dass ein Konzert nie nur ein Moment ist. Es ist das Ergebnis vieler Jahre."] },
  "unwrapped": { format: "Bildserie", tools: "Photoshop,<br>Illustrator", collab: "Fachklasse<br>Grafik Luzern.",
    sub: "Verpackungscodes, gebrochen.", text: ["Dieses Projekt untersucht die typischen Formen verschiedener Getränke. Ich wollte herausfinden, wie gut wir ein Produkt allein an seiner Form erkennen, und habe jedes Getränk deshalb auf mehrere Arten gezeigt. Zuerst so, wie wir es aus dem Alltag kennen. Dann reduziert auf eine schwarz-weisse Silhouette. In der nächsten Version bleibt nur die vereinfachte Etikette übrig. Eine weitere zeigt die Inhaltsstoffe, weil viele gar nicht genau wissen, was sie trinken. Zum Schluss habe ich die Produkte vertauscht: Die Flasche behält ihre Form, übernimmt aber das Design eines anderen bekannten Getränks. Das zeigt, wie eng unsere Wahrnehmung an vertraute Formen gebunden ist und wie leicht sie sich täuschen lässt."] },
  "center-of-gravity": { format: "Bildsequenzen", tools: "Layout,<br>Animation", collab: "Fachklasse<br>Grafik Luzern.",
    sub: "Layout lenkt die Wahrnehmung.", text: ["In diesem Projekt habe ich getestet, wie Position und Grösse ein Layout verändern. Ich gestaltete mehrere Sequenzen aus fünf Bildern, nur mit schwarzen und weissen Quadraten. Ich drehte sie, teilte sie diagonal in Dreiecke und legte sie übereinander. Ausserdem arbeitete ich mit Negativraum, sodass die leeren Flächen ebenso zählten wie die gefüllten. Weil ich dieselben Formen von Bild zu Bild verschob, skalierte und drehte, konnte ich genau sehen, was eine einzelne Änderung bewirkt. Oft reichte eine kleine Verschiebung, damit die ganze Komposition anders wirkte. Mit nur zwei Farben und einfachen geometrischen Formen wurde das besonders deutlich."] },
  "around-the-clock": { format: "Buch", tools: "InDesign,<br>Fotografie", collab: "Nach Christian<br>Marclays<br>The Clock.",
    sub: "Ein Tag, viele Blicke.", text: ["Ausgangspunkt war Christian Marclays Film The Clock. Darin schneidet er unzählige Filmszenen, in denen eine Uhr zu sehen ist, zu einem 24-Stunden-Film zusammen. Nach dieser Idee bekam jede und jeder von uns eine Tageszeit, die an die vorherige anschloss. Dazu schrieben wir eine Geschichte und planten eine Serie aus sechs Bildern. Aus diesem Material gestaltete ich ein Drehbuch. Am rechten Rand jeder Seite läuft eine Zeitleiste durch das ganze Buch und verbindet die Bilder mit ihren Uhrzeiten. Zusammen ergeben unsere Geschichten einen ganzen Tag, ähnlich wie die vielen Fragmente in Marclays Film."] },
};
// data-de="…": the German version of an element's content; main.js swaps it in when the visitor picks DE
const tr = (deHtml) => (deHtml == null ? "" : ` data-de="${esc(deHtml)}"`);
const langBtn = `<button class="lang" type="button" data-lang-toggle aria-label="Sprache wechseln / switch language"><span data-l="en">EN</span><span data-l="de">DE</span></button>`;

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
// Design process pictures (img/process/<slug>-NN.jpg) and their sizes
let PROCESS = {};
try { PROCESS = JSON.parse(fs.readFileSync(path.join(OUT, "img/process/sizes.json"), "utf8")); } catch (e) {}
const processBlock = (p) => {
  const files = Object.keys(PROCESS).filter((f) => f.startsWith(p.slug + "-")).sort();
  if (!files.length) return "";
  // .mp4 files play as short silent loops; the .jpg with the same name is shown until the video starts
  const media = (f, k) => /\.mp4$/.test(f)
    ? `<video src="../img/process/${f}" poster="../img/process/${f.replace(/\.mp4$/, ".jpg")}" muted loop playsinline preload="none" aria-label="${esc(p.title)} — process ${k + 1}" style="aspect-ratio:${PROCESS[f][0]} / ${PROCESS[f][1]}"></video>`
    : `<img src="../img/process/${f}" alt="${esc(p.title)} — process ${k + 1}" loading="lazy" draggable="false" style="aspect-ratio:${PROCESS[f][0]} / ${PROCESS[f][1]}">`;
  const fig = (f, k, cls) => `<figure class="process__item process__item--${cls}">${media(f, k)}</figure>`;
  // one column: every picture the full width of the column, one under the other
  const out = files.map((f, k) => fig(f, k, "full"));
  return `
  <div class="process">
    <button class="process__toggle" type="button" aria-expanded="false" aria-controls="process-${p.slug}">
      <span class="process__label" data-en="Show the design process" data-de="Gestaltungsprozess zeigen">Show the design process</span>
      <svg viewBox="0 0 48 24" width="48" height="24" aria-hidden="true"><path d="M2 3 L24 21 L46 3" fill="none" stroke="currentColor" stroke-width="2"/></svg>
    </button>
    <section class="process__body" id="process-${p.slug}" aria-label="Design process">
      <div class="process__inner">
        <div class="process__grid">
${out.map((x) => "          " + x).join("\n")}
        </div>
      </div>
    </section>
  </div>
`;
};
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
  // "file.mp4#t=1.2" starts the video 1.2 s in (set by main.js), so copies of one video show different moments
  // "file.mp4#t=1.2,2.4" plays only that section, over and over
  const [, start, end] = src.match(/#t=([\d.]+)(?:,([\d.]+))?/) || [];
  src = src.split("#")[0];
  const at = (start ? ` data-start="${start}"` : "") + (end ? ` data-end="${end}"` : "");
  const c = VIDEO_CROP[src.split("/").pop()];
  if (!c) return `<figure class="gallery__item gallery__item--video"><video src="../${src}"${at} muted loop playsinline preload="metadata" aria-label="${label}"></video></figure>`;
  const [W, H, l, t, r, b] = c.map((v, i) => (i < 2 || !v ? v : v + 3)); // 3px extra for the soft edge
  const cw = W - l - r, ch = H - t - b, pc = (v) => +(v * 100).toFixed(3) + "%";
  return `<figure class="gallery__item gallery__item--video" style="aspect-ratio:${cw}/${ch}"><video src="../${src}"${at} style="width:${pc(W / cw)};height:${pc(H / ch)};left:${pc(-l / cw)};top:${pc(-t / ch)}" muted loop playsinline preload="metadata" aria-label="${label}"></video></figure>`;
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
// public address of the site (for link previews, sitemap and the 404 page)
const SITE = "https://robin-eg.github.io/Portfolio_2026/";
const head = (title, depth, desc = "Ann-Robin Egli — graphic design student from Switzerland. Books, editorial design, typography and photography.", image = "img/covers/im-perfect.jpg", page = "") => {
  const r = "../".repeat(depth);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${SITE}${page}">
<meta property="og:image" content="${SITE}${image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${SITE}${page}">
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
  <a href="${r}index.html"${tr("Galerie")}>Gallery</a>
  <span class="nav__end">${langBtn}<a href="${r}about.html"${current === "about" ? ' aria-current="page"' : ""}${tr("Über mich")}>About me</a></span>
</nav>`;
};
const foot = (depth) => {
  const r = "../".repeat(depth);
  return `<footer class="foot">
  <span>© <span data-year>2026</span> Ann-Robin Egli</span>
  <a href="${r}library.html"${tr("Archiv")}>Archive</a>
  <a href="${r}about.html"${tr("Über mich")}>About me</a>
  <a href="mailto:ar.egli@gmx.ch">ar.egli@gmx.ch</a>
  <a href="https://www.instagram.com/r3d_sketch/" target="_blank" rel="noopener">Instagram</a>
</footer>`;
};
const giant = (lines, fit, cls) => `<div class="giant${cls ? " " + cls : ""}" aria-hidden="true"${fit ? ` data-fit="${fit}"` : ""}>${lines.map((l) => `<span>${esc(l)}</span>`).join("")}</div>`;
const pad = (n) => String(n).padStart(2, "0");

// ---- js/projects.js (data for the home stream) ----
w("js/projects.js", `/* The ${P.length} projects shown on the home page. Order = order of the cards. */\nwindow.PROJECTS = ${JSON.stringify(P.map((p) => ({ title: p.title, url: `projects/${p.slug}.html`,
  // home cards show a small detail shot (img/teasers/<slug>.jpg) instead of the full cover, if there is one
  cover: fs.existsSync(path.join(OUT, `img/teasers/${p.slug}.jpg`)) ? `img/teasers/${p.slug}.jpg` : p.cover })), null, 2)};\n`);

// ---- project pages ----
P.forEach((p, i) => {
  const next = P[(i + 1) % P.length];
  const prev = P[(i - 1 + P.length) % P.length];
  const html = `${head(`${p.title} — Ann-Robin Egli`, 1, `${p.title} (${p.year}): ${p.sub} A project by the graphic design student Ann-Robin Egli.`, p.cover, `projects/${p.slug}.html`)}
<body>
${nav(1)}

<main>
  <section class="project-hero" data-gallery>
    ${giant(p.giant, p.giant.length > 1 ? 0.8 : 0.9)}
    <div class="gallery">
      <div class="gallery__track" tabindex="0" aria-label="Pictures of ${esc(p.title)}, scroll sideways">
${p.gallery.map((src, k) => /\.mp4(#|$)/.test(src)
  ? `        ${videoFigure(src, `${esc(p.title)} — animation ${k + 1}`)}`
  : `        ${imageFigure(src, `${esc(p.title)} — picture ${k + 1}`, k > 2)}`).join("\n")}
      </div>
    </div>
    <div class="gallery__ui">
      <span class="gallery__count">01 / ${pad(p.gallery.length)}</span>
      <span class="gallery__progress"><i></i></span>
      <span class="gallery__btns">
        <button class="btn-round" data-prev aria-label="Previous picture"><svg class="arrow" viewBox="0 0 18 12" aria-hidden="true"><path d="M17 6H1.5M6.5 1 1.5 6l5 5"/></svg></button>
        <button class="btn-round" data-next aria-label="Next picture"><svg class="arrow" viewBox="0 0 18 12" aria-hidden="true"><path d="M1 6h15.5M11.5 1l5 5-5 5"/></svg></button>
      </span>
    </div>
    <button class="scroll-hint" type="button" aria-label="Scroll down to the project text">
      <svg viewBox="0 0 48 24" width="48" height="24" aria-hidden="true"><path d="M2 3 L24 21 L46 3" fill="none" stroke="currentColor" stroke-width="2"/></svg>
    </button>
  </section>

  <article class="text-page">
    <h1 class="text-page__title">${esc(p.title)}</h1>
    <div class="meta-l">
      <p>${p.year}</p>
      <p${tr(DE[p.slug]?.format)}>${esc(p.format)}</p>
      <p${tr(DE[p.slug]?.tools)}>${p.tools}</p>
    </div>
    <div class="meta-r">
      <p>${esc(p.kind)}</p>
      <p${tr(DE[p.slug]?.collab)}>${p.collab}</p>
    </div>
    <div class="text-page__body">
      <h2${tr(DE[p.slug]?.sub)}>${esc(p.sub)}</h2>
${p.text.map((t, k) => `      <p${tr(DE[p.slug]?.text?.[k])}>${esc(t)}</p>`).join("\n")}
    </div>
  </article>
${processBlock(p)}
  <a class="next" href="${next.slug}.html">
    <span class="next__label"><span${tr(`Nächstes Projekt — ${pad(((i + 1) % P.length) + 1)} / ${pad(P.length)}`)}>Next project — ${pad(((i + 1) % P.length) + 1)} / ${pad(P.length)}</span><svg class="arrow" viewBox="0 0 18 12" aria-hidden="true"><path d="M1 6h15.5M11.5 1l5 5-5 5"/></svg></span>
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
<main class="home">
  ${giant(["Ann-Robin"])}
  <div class="home__lang">${langBtn}</div>
  <h1 class="sr-only">Ann-Robin Egli — graphic design portfolio</h1>
  <div class="stage" data-stage>
    <div class="stage__inner"></div>
  </div>
  <div class="home__foot">
    <span data-de="Scrollen zum Blättern">Scroll to browse</span>
    <span data-de="Klicke auf ein Bild, um das Projekt zu öffnen">Click a picture to open the project</span>
  </div>
</main>
<script src="js/projects.js?v=${V}"></script>
<script src="js/main.js?v=${V}"></script>
</body>
</html>
`);

// ---- library ----
w("library.html", `${head("Archive — Ann-Robin Egli", 0, undefined, undefined, "library.html")}
<body>
${nav(0, "library")}
<main class="library">
  <h1 class="sr-only"${tr("Archiv")}>Archive</h1>
  <div class="giant" aria-hidden="true"><span${tr("Archiv")}>Archive</span></div>
  <div class="library__head"><span${tr(`Ausgewählte Arbeiten, ${Math.min(...P.map((p) => p.year))}–${Math.max(...P.map((p) => p.year))}`)}>Selected work, ${Math.min(...P.map((p) => p.year))}–${Math.max(...P.map((p) => p.year))}</span><span${tr(`${pad(P.length)} Projekte`)}>${pad(P.length)} projects</span></div>
  <ul class="list">
${P.map((p, i) => `    <li><a href="projects/${p.slug}.html" data-img="${p.cover}">
      <img class="list__thumb" src="${p.cover}" alt="" loading="lazy">
      <span class="list__no">${pad(i + 1)}</span>
      <span class="list__title">${esc(p.title)}</span>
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
w("about.html", `${head("About me — Ann-Robin Egli", 0, undefined, "img/about-portrait.webp", "about.html")}
<body>
${nav(0, "about")}
<main>
  <section class="about-hero">
    <img src="img/about-portrait.webp" alt="Ann-Robin Egli sitting on the floor, leaning on one knee">
    <h1 class="sr-only"${tr("Über mich")}>About me</h1>
    <div class="giant about-giant" aria-hidden="true"><span${tr("Über mich")}>About me</span></div>
    <p class="about-hero__text"${tr("Ich heisse Ann-Robin Egli. Ich bin 19 Jahre alt und in der Ausbildung an der Fachklasse Grafik in Luzern. Ich liebe Bücher, Gedrucktes und die kleinen Dinge im Alltag: Corner Shops, handgeschriebene Schilder, Stempel und Übriggebliebenes. In meiner Arbeit verbinde ich Editorial Design, Typografie und Fotografie.")}>My name is Ann-Robin Egli. I am a 19-year-old graphic design student from Switzerland, currently at the Fachklasse Grafik in Luzern. I love books, printed matter and the little things in everyday life: corner shops, handwritten signs, stamps and leftovers. In my work I combine editorial design, typography and photography.</p>
    <dl class="about-hero__contact">
      <dt>Mail:</dt><dd><a href="mailto:ar.egli@gmx.ch">ar.egli@gmx.ch</a></dd>
      <dt>Instagram:</dt><dd><a href="https://www.instagram.com/r3d_sketch/" target="_blank" rel="noopener">@r3d_sketch</a></dd>
    </dl>
  </section>

</main>
${foot(0)}
<script src="js/main.js?v=${V}"></script>
</body>
</html>
`);
w("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
w("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${["", "about.html", "library.html", ...P.map((p) => `projects/${p.slug}.html`)].map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n")}
</urlset>
`);
// 404: GitHub Pages shows it for any wrong address, so all links are absolute
w("404.html", `${head("Page not found — Ann-Robin Egli", 0).replace('href="css/', 'href="' + SITE + 'css/').replace("<head>", '<head>\n<meta name="robots" content="noindex">')}
<body>
<nav class="nav" aria-label="Main">
  <a href="${SITE}"${tr("Galerie")}>Gallery</a>
  <span class="nav__end">${langBtn}<a href="${SITE}about.html"${tr("Über mich")}>About me</a></span>
</nav>
<main class="notfound">
  <div class="giant" aria-hidden="true"><span>404</span></div>
  <h1 class="notfound__text"${tr(`Diese Seite gibt es nicht. <a href="${SITE}">Zurück zu den Projekten</a>`)}>This page does not exist. <a href="${SITE}">Back to the projects</a></h1>
</main>
<script src="${SITE}js/main.js?v=${V}"></script>
</body>
</html>
`);
console.log("built", P.length, "projects");
