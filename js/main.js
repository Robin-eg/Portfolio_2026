/* Ann-Robin Egli — Portfolio interactions */
(() => {
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(pointer: fine)").matches;

  /* ---------- Language: English (default) or German ---------- */
  // elements with data-de="…" get their German text swapped in; the English one is kept in data-en
  let lang = "en";
  try { lang = localStorage.getItem("lang") === "de" ? "de" : "en"; } catch (e) {}
  const L = (en, de) => (lang === "de" ? de : en);
  const TITLE = document.title;
  const TITLE_DE = TITLE.replace(/^Archive —/, "Archiv —").replace(/^About me —/, "Über mich —").replace(/^Page not found —/, "Seite nicht gefunden —").replace("Graphic Design Portfolio", "Grafikdesign-Portfolio");
  function applyLang() {
    document.documentElement.lang = lang;
    document.title = lang === "de" ? TITLE_DE : TITLE;
    document.querySelectorAll("[data-de]").forEach((el) => {
      if (el.dataset.en == null) el.dataset.en = el.innerHTML;
      const html = lang === "de" ? el.dataset.de : el.dataset.en;
      if (el.innerHTML !== html) el.innerHTML = html;
    });
    document.querySelectorAll("[data-l]").forEach((s) => s.classList.toggle("is-on", s.dataset.l === lang));
    document.querySelectorAll("[data-lang-toggle]").forEach((b) => b.setAttribute("aria-label", lang === "de" ? "Switch to English" : "Auf Deutsch wechseln"));
  }
  applyLang();
  document.querySelectorAll("[data-lang-toggle]").forEach((b) => b.addEventListener("click", () => {
    lang = lang === "de" ? "en" : "de";
    try { localStorage.setItem("lang", lang); } catch (e) {}
    applyLang();
    fitGiant();
    tightenText();
  }));

  /* ---------- Giant blurred words: fit each line to the screen width ---------- */
  const inkCtx = document.createElement("canvas").getContext("2d");
  // where the visible letters sit inside a line box with line-height 1 (in px, for a given size)
  function ink(span, size) {
    const cs = getComputedStyle(span);
    inkCtx.font = `${cs.fontWeight} ${size}px ${cs.fontFamily}`;
    const m = inkCtx.measureText(span.textContent.toUpperCase());
    const fa = m.fontBoundingBoxAscent, fd = m.fontBoundingBoxDescent;
    const baseline = (size - (fa + fd)) / 2 + fa;
    return { top: baseline - m.actualBoundingBoxAscent, bottom: baseline + m.actualBoundingBoxDescent };
  }

  function fitGiant() {
    const W = document.documentElement.clientWidth;
    // phones, home page: the two words keep a little distance from the top and bottom of the screen
    const phone = matchMedia("(max-width: 820px)").matches;
    // (plus the iPhone status bar / home bar areas, so the blur is never hidden behind them)
    const safe = document.createElement("div");
    safe.style.cssText = "position:fixed;visibility:hidden;padding-top:env(safe-area-inset-top,0px)";
    document.body.appendChild(safe);
    const safeTop = parseFloat(getComputedStyle(safe).paddingTop) || 0;
    safe.remove();
    const vGap = phone ? Math.round(innerHeight * 0.08) : 0;
    document.querySelectorAll(".giant").forEach((g) => {
      // the same space above every big title on phones (a little more on the other pages than on the home page)
      const topGap = phone ? Math.round(innerHeight * (g.closest(".home") ? 0.08 : 0.11)) + safeTop : 0;
      const spans = [...g.querySelectorAll("span")];
      // every line gets its own size so it fills the full width of the screen
      const sizes = spans.map((s) => {
        s.style.cssText = "font-size:100px;display:inline-block";
        const r = s.getBoundingClientRect().width;
        return r ? (100 * W) / r : 0;
      });
      spans.forEach((s, i) => { s.style.cssText = `font-size:${sizes[i]}px`; });

      // project pages: the letters span exactly the screen height, as wide as that allows
      if (g.closest(".project-hero")) {
        // phones: keep the same space above (and below) the letters as on the other pages
        const H = g.clientHeight - topGap - vGap;
        let inks = spans.map((s, i) => ink(s, sizes[i]));
        const minGap = spans.length > 1 ? H * 0.015 : 0;
        const total = inks.reduce((a, k) => a + k.bottom - k.top, 0) + minGap * (spans.length - 1);
        if (total > H) {
          const f = (H - minGap * (spans.length - 1)) / (total - minGap * (spans.length - 1));
          sizes.forEach((v, i) => (sizes[i] = v * f));
          inks = spans.map((s, i) => ink(s, sizes[i]));
        }
        const inkSum = inks.reduce((a, k) => a + k.bottom - k.top, 0);
        // first line touches the top edge, last line the bottom edge, gaps shared evenly
        const gap = spans.length > 1 ? (H - inkSum) / (spans.length - 1) : 0;
        let y = topGap;
        spans.forEach((s, i) => {
          s.style.cssText = `font-size:${sizes[i]}px;line-height:1;position:absolute;left:0;right:0;top:${y - inks[i].top}px`;
          y += inks[i].bottom - inks[i].top + gap;
        });
      }
      // home on larger screens: the name is only so big that the pictures cover the lower half of its letters
      // phones: the letters of the first line touch the top of the screen exactly
      else {
        g.style.marginTop = "0px";
        if (matchMedia("(max-width: 820px)").matches && spans[0]) {
          const s = spans[0], cs = getComputedStyle(s);
          inkCtx.font = `${cs.fontWeight} ${sizes[0]}px ${cs.fontFamily}`;
          const m = inkCtx.measureText(s.textContent.toUpperCase());
          const lh = parseFloat(cs.lineHeight) || sizes[0];
          const inkTop = s.getBoundingClientRect().top + scrollY + (lh - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2 + m.fontBoundingBoxAscent - m.actualBoundingBoxAscent;
          g.style.marginTop = `${-inkTop + topGap}px`;
        }
      }
      // let the page know how tall the big word is, so content can start below it
      g.parentElement.style.setProperty("--giant-h", g.offsetHeight + (g.closest(".project-hero") ? 0 : topGap) + "px");
    });
  }
  fitGiant();
  if (document.fonts) document.fonts.ready.then(fitGiant);
  addEventListener("resize", fitGiant);

  // project pages with a one-line background title: the space between the picture row and the project title is half its natural size
  function tightenText() {
    const ui = document.querySelector(".project-hero .gallery__ui");
    const page = document.querySelector(".text-page");
    const title = page && page.querySelector(".text-page__title");
    if (!ui || !title) return;
    page.style.marginTop = "0px";
    // only when the big blurred title in the background is a single line
    if (document.querySelectorAll(".project-hero .giant span").length !== 1) return;
    // phones: the project title sits where a second background line would end —
    // the bottom of its letters lines up with the bottom of the big background word box
    if (matchMedia("(max-width: 820px)").matches) {
      const giant = document.querySelector(".project-hero .giant");
      const cs = getComputedStyle(title);
      const size = parseFloat(cs.fontSize), lh = parseFloat(cs.lineHeight) || size;
      inkCtx.font = `${cs.fontWeight} ${size}px ${cs.fontFamily}`;
      const m = inkCtx.measureText(title.textContent);
      const inkBottom = title.getBoundingClientRect().top + (lh - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2 + m.fontBoundingBoxAscent + m.actualBoundingBoxDescent;
      const lower = 40;   // px further down than where a second background line would end
      page.style.marginTop = `${-(inkBottom - giant.getBoundingClientRect().bottom - lower)}px`;
      return;
    }
    const gap = title.getBoundingClientRect().top - ui.getBoundingClientRect().bottom;
    page.style.marginTop = `${-Math.max(0, gap / 2)}px`;
  }
  tightenText();
  addEventListener("load", tightenText);
  addEventListener("resize", tightenText);
  if (document.fonts) document.fonts.ready.then(tightenText);

  /* ---------- Soft page transitions ---------- */
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin && url.protocol !== "file:") return;
    if (/^(mailto|tel):/.test(a.getAttribute("href"))) return;
    if (url.pathname === location.pathname && url.hash) return;
    e.preventDefault();
    document.body.classList.add("is-leaving");
    setTimeout(() => (location.href = a.href), reduceMotion ? 0 : 340);
  });
  addEventListener("pageshow", () => document.body.classList.remove("is-leaving"));

  /* ---------- Cursor label that follows the mouse ---------- */
  const label = document.createElement("div");
  label.className = "cursor-label";
  label.setAttribute("aria-hidden", "true");
  document.body.appendChild(label);
  let mx = 0, my = 0, lx = 0, ly = 0, following = false;
  // the loop only runs while the label is catching up with the mouse (never on touch screens)
  const follow = () => {
    lx += (mx - lx) * 0.25;
    ly += (my - ly) * 0.25;
    label.style.left = lx + "px";
    label.style.top = ly + "px";
    following = Math.abs(mx - lx) + Math.abs(my - ly) > 0.5;
    if (following) requestAnimationFrame(follow);
  };
  addEventListener("pointermove", (e) => {
    mx = e.clientX; my = e.clientY;
    if (finePointer && !following) { following = true; requestAnimationFrame(follow); }
  });
  const showLabel = (html) => { if (!finePointer) return; label.innerHTML = html; label.classList.add("is-on"); };
  const hideLabel = () => label.classList.remove("is-on");

  const keyFree = (e) => !(e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) && !e.target.closest("input, textarea, select, [contenteditable]");

  /* ---------- HOME: card stacks that move only when you scroll ---------- */
  const stage = document.querySelector("[data-stage]");
  if (stage && window.PROJECTS) {
    const P = window.PROJECTS;
    const inner = stage.querySelector(".stage__inner");
    const DEPTH = 6;          // cards visible behind the front card
    const GAP = 420;          // px of depth between two cards
    const PX_PER_STEP = 520;  // scroll distance that moves one card out
    const pad = (n) => String(n + 1).padStart(2, "0");
    const mod = (n, m) => ((n % m) + m) % m;

    P.forEach((p) => { const i = new Image(); i.src = p.cover; });

    const sides = [["left", 0, -1], ["right", Math.floor(P.length / 2), 1]].map(([side, offset, dir]) => {
      const pool = Array.from({ length: DEPTH + 1 }, () => {
        const card = document.createElement("a");
        card.className = `card card--${side}`;
        card.innerHTML = '<img alt="" decoding="async">';
        inner.appendChild(card);
        return card;
      });
      return { pool, offset, dir };
    });

    const setCard = (card, idx) => {
      if (card.dataset.idx === String(idx)) return;
      const p = P[idx];
      card.href = p.url;
      card.dataset.idx = idx;
      card.setAttribute("aria-label", `${pad(idx)} ${p.title}, open project`);
      card.querySelector("img").src = p.cover;
    };

    // on touch screens the hint says swipe instead of scroll
    if (!finePointer) {
      const first = document.querySelector(".home__foot span");
      if (first) { first.dataset.en = "Swipe to browse"; first.dataset.de = "Wischen zum Blättern"; applyLang(); }
    }

    let target = 0, pos = 0;
    let px = -1, py = -1, hovered = null;   // pointer position for the card hover

    const render = () => {
      const base = Math.floor(pos);
      const f = pos - base;                       // how far the front card has left (0…1)
      const vh = innerHeight;
      sides.forEach(({ pool, offset, dir }) => {
        for (let s = 0; s <= DEPTH; s++) {
          const n = base + s;                     // absolute card number → endless
          const card = pool[mod(n, pool.length)];
          setCard(card, mod(n + offset, P.length));
          const d = s - f;                        // depth slot: 0 = front
          let t, o = 1;
          if (s === 0) {
            // only the front card slides out: left upwards, right downwards
            const e = f * f * (3 - 2 * f);
            card._rot = dir * e * 3;
            t = `translate3d(0, ${dir * e * vh * 1.3}px, 0) rotate(${card._rot}deg)`;
          } else {
            card._rot = 0;
            t = `translate3d(0, 0, ${-d * GAP}px)`;
            if (d > DEPTH - 1) o = DEPTH - d;     // fade in at the very back
          }
          card.style.transform = t;
          card.style.opacity = o;
          card._on = o > 0.01;
          card.style.zIndex = DEPTH - s;
          card.tabIndex = s === 0 ? 0 : -1;
          if (s === 0) card.removeAttribute("aria-hidden"); else card.setAttribute("aria-hidden", "true");
        }
      });
    };

    // the loop runs only while the cards are moving; scrolling, the mouse or a resize start it again
    let running = false;
    const tick = () => {
      // no snapping: the stack stays exactly where scrolling stopped
      const k = reduceMotion ? 1 : 0.12;
      pos += (target - pos) * k;
      if (Math.abs(target - pos) < 0.0005) pos = target;
      render();
      updateHover();
      running = pos !== target;
      if (running) requestAnimationFrame(tick);
    };
    const kick = () => { if (!running) { running = true; requestAnimationFrame(tick); } };
    addEventListener("resize", kick);

    /* Clicks: browsers (Safari especially) are unreliable at telling which 3D card is under
       the pointer, so we work it out ourselves: the front-most card that shows at that point. */
    const all = sides.flatMap((x) => x.pool);
    const cardAt = (x, y) => {
      let best = null;
      for (const c of all) {
        if (!c._on || getComputedStyle(c).visibility === "hidden") continue;
        if (best && +c.style.zIndex <= +best.style.zIndex) continue;
        const r = c.getBoundingClientRect();
        let inside;
        if (c._rot) {
          // the front card is tilted a little: turn the point back before testing
          const cx = (r.left + r.right) / 2, cy = (r.top + r.bottom) / 2;
          const a = (-c._rot * Math.PI) / 180, dx = x - cx, dy = y - cy;
          const rx = dx * Math.cos(a) - dy * Math.sin(a), ry = dx * Math.sin(a) + dy * Math.cos(a);
          inside = Math.abs(rx) <= c.offsetWidth / 2 && Math.abs(ry) <= c.offsetHeight / 2;
        } else inside = x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
        if (inside) best = c;
      }
      return best;
    };

    const home = stage.closest("main") || document.body;
    function updateHover() {
      const c = px < 0 ? null : cardAt(px, py);   // px stays -1 until the first pointer move
      if (c === hovered) return;
      hovered?.classList.remove("is-hover");
      hovered = c;
      home.style.cursor = c ? "pointer" : "";
      if (c) {
        c.classList.add("is-hover");
        const idx = +c.dataset.idx;
        showLabel(`<b>${pad(idx)}</b>${P[idx].title}`);
      } else hideLabel();
    }
    addEventListener("pointermove", (e) => {
      const blocked = e.target.closest("a:not(.card), button");
      px = blocked ? -1 : e.clientX; py = e.clientY;
      kick();
    });
    document.addEventListener("pointerleave", () => { px = -1; kick(); });
    home.addEventListener("click", (e) => {
      if (e.target.closest("a, button")) return;   // nav, footer links and the cards' own keyboard clicks
      const c = cardAt(e.clientX, e.clientY);
      if (c) { e.preventDefault(); c.click(); }
    });

    // the hint fades away as soon as the visitor starts browsing
    const foot = document.querySelector(".home__foot");
    const hideHint = () => foot && foot.classList.add("is-gone");

    const nudge = (amount, reach = 1.5) => {
      if (!amount) return;
      hideHint();
      // keep the motion close to what is on screen, so fast flicks stay readable
      target = Math.max(pos - reach, Math.min(pos + reach, target + amount));
      kick();
    };

    addEventListener("wheel", (e) => {
      e.preventDefault();
      const px = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
      nudge(px / PX_PER_STEP);
    }, { passive: false });

    // touch screens: a short swipe already moves a whole card, and a flick keeps the cards running
    const TOUCH_GAIN = 6;   // how much stronger a finger moves the cards than the mouse wheel
    let touchY = null, touchT = 0, vel = 0;
    addEventListener("touchstart", (e) => { touchY = e.touches[0].clientY; touchT = performance.now(); vel = 0; }, { passive: true });
    addEventListener("touchmove", (e) => {
      if (touchY === null) return;
      e.preventDefault();
      const y = e.touches[0].clientY, t = performance.now();
      const dy = touchY - y;
      vel = 0.6 * vel + 0.4 * (dy / Math.max(1, t - touchT));   // px per ms, smoothed
      nudge((dy * TOUCH_GAIN) / PX_PER_STEP, 3);
      touchY = y; touchT = t;
    }, { passive: false });
    addEventListener("touchend", () => {
      if (touchY !== null && performance.now() - touchT < 80) nudge((vel * 180 * TOUCH_GAIN) / PX_PER_STEP, 4);
      touchY = null;
    });

    // the home page is one screen without scrolling, so these keys move the cards instead
    addEventListener("keydown", (e) => {
      if (!keyFree(e)) return;
      if (["ArrowDown", "PageDown", "ArrowRight", " "].includes(e.key)) { e.preventDefault(); hideHint(); target = Math.floor(target + 1e-6) + 1; kick(); }
      if (["ArrowUp", "PageUp", "ArrowLeft"].includes(e.key)) { e.preventDefault(); hideHint(); target = Math.ceil(target - 1e-6) - 1; kick(); }
    });
    render();
  }

  /* ---------- PROJECT: horizontal picture row ---------- */
  const lightbox = (() => {
    let box, img, count, list = [], at = 0;
    const build = () => {
      box = document.createElement("div");
      box.className = "lightbox";
      box.setAttribute("role", "dialog");
      box.setAttribute("aria-modal", "true");
      box.innerHTML = `
        <img alt="">
        <button class="btn-round lightbox__close" aria-label="Close">✕</button>
        <button class="btn-round lightbox__prev" aria-label="Previous picture">←</button>
        <button class="btn-round lightbox__next" aria-label="Next picture">→</button>
        <div class="lightbox__count"></div>`;
      document.body.appendChild(box);
      img = box.querySelector("img");
      count = box.querySelector(".lightbox__count");
      box.querySelector(".lightbox__close").onclick = close;
      box.querySelector(".lightbox__prev").onclick = () => show(at - 1);
      box.querySelector(".lightbox__next").onclick = () => show(at + 1);
      box.addEventListener("click", (e) => { if (e.target === box) close(); });
      addEventListener("keydown", (e) => {
        if (!box.classList.contains("is-open")) return;
        if (e.key === "Escape") close();
        if (e.key === "ArrowLeft") show(at - 1);
        if (e.key === "ArrowRight") show(at + 1);
      });
    };
    const show = (i) => {
      at = (i + list.length) % list.length;
      img.src = list[at].src;
      img.alt = list[at].alt;
      count.textContent = `${at + 1} / ${list.length}`;
    };
    const open = (imgs, i) => {
      back = document.activeElement;
      if (!box) build();
      list = imgs;
      show(i);
      box.classList.add("is-open");
      box.querySelector(".lightbox__close").focus();
    };
    let back = null;   // where the keyboard focus goes back to after closing
    const close = () => { box.classList.remove("is-open"); back?.focus?.(); };
    return { open, isOpen: () => box && box.classList.contains("is-open") };
  })();

  document.querySelectorAll("[data-gallery]").forEach((g) => {
    const track = g.querySelector(".gallery__track");
    const items = [...track.children];
    const imgs = items.map((f) => f.querySelector("img")).filter(Boolean); // videos play in place, pictures open big
    const bigList = () => imgs.map((im) => ({ src: im.currentSrc || im.src, alt: im.alt }));
    const counter = g.querySelector(".gallery__count");
    const bar = g.querySelector(".gallery__progress i");

    // no snapping: the row stays exactly where you leave it
    // centre of the visible row, and of each picture
    const mid = () => track.scrollLeft + track.clientWidth / 2;
    const centre = (it) => it.offsetLeft + it.offsetWidth / 2;
    const current = () => {   // the picture you are looking at
      const max = track.scrollWidth - track.clientWidth;
      if (track.scrollLeft <= 2) return 0;
      if (track.scrollLeft >= max - 2) return items.length - 1;
      let best = 0;
      items.forEach((it, i) => { if (Math.abs(centre(it) - mid()) < Math.abs(centre(items[best]) - mid())) best = i; });
      return best;
    };
    const goTo = (i) => {     // arrows: bring the picture to the middle of the screen
      i = Math.max(0, Math.min(items.length - 1, i));
      track.scrollTo({ left: centre(items[i]) - track.clientWidth / 2, behavior: reduceMotion ? "auto" : "smooth" });
    };
    // next = first picture whose middle is right of the screen's middle; previous = last one left of it
    const step = (dir) => {
      const m = mid();
      if (dir > 0) { const i = items.findIndex((it) => centre(it) > m + 4); goTo(i < 0 ? items.length - 1 : i); }
      else { let i = -1; items.forEach((it, k) => { if (centre(it) < m - 4) i = k; }); goTo(Math.max(0, i)); }
    };
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? track.scrollLeft / max : 1})`;
      if (counter) counter.textContent = `${String(current() + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`;
    };
    track.addEventListener("scroll", update, { passive: true });

    g.querySelector("[data-prev]")?.addEventListener("click", () => step(-1));
    g.querySelector("[data-next]")?.addEventListener("click", () => step(1));

    // drag to scroll with the mouse
    let down = false, moved = false, startX = 0, startLeft = 0;
    track.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true; moved = false; startX = e.clientX; startLeft = track.scrollLeft;
    });
    addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 6) { moved = true; track.classList.add("is-dragging"); }
      if (moved) track.scrollLeft = startLeft - dx;
    });
    addEventListener("pointerup", () => {
      if (!down) return;
      down = false;
      track.classList.remove("is-dragging");
    });

    // click a picture to see it big (a drag only scrolls the row)
    imgs.forEach((im, i) => {
      im.addEventListener("pointerenter", () => showLabel(L("Click to enlarge", "Klicken zum Vergrössern")));
      im.addEventListener("pointerleave", hideLabel);
      im.addEventListener("click", () => { if (!moved) { hideLabel(); lightbox.open(bigList(), i); } });
    });

    // left / right arrow keys move the row, but only while it is on screen and the keys are not needed elsewhere
    addEventListener("keydown", (e) => {
      if (lightbox.isOpen() || !keyFree(e)) return;
      const r = track.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    });

    // videos in the row play only while they are on screen (they do not all download when the page opens)
    const vids = [...track.querySelectorAll("video")];
    if (vids.length && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => entries.forEach((en) => {
        if (en.isIntersecting && !reduceMotion) en.target.play().catch(() => {});
        else en.target.pause();
      }), { threshold: 0.2 });
      vids.forEach((v) => io.observe(v));
    } else vids.forEach((v) => v.play().catch(() => {}));

    // a video can be cut into sections: each copy plays only its own part (data-start → data-end), on repeat
    const parts = [...track.querySelectorAll("video[data-start]")];
    parts.forEach((v) => {
      const seek = () => { v.currentTime = +v.dataset.start; v.play().catch(() => {}); };
      if (v.readyState >= 1) seek(); else v.addEventListener("loadedmetadata", seek, { once: true });
      v.addEventListener("ended", seek);
    });
    if (parts.some((v) => v.dataset.end)) (function loopParts() {
      parts.forEach((v) => {
        const a = +v.dataset.start, b = +v.dataset.end;
        if (b && (v.currentTime >= b || v.currentTime < a - 0.05)) v.currentTime = a;
      });
      requestAnimationFrame(loopParts);
    })();

    // start at the first picture, without jumping once the page has loaded
    update();
    addEventListener("load", update);
  });

  /* ---------- LIBRARY: floating preview ---------- */
  const preview = document.querySelector(".preview");
  if (preview) {
    const pimg = preview.querySelector("img");
    let px = 0, py = 0, moving = false;
    const loop = () => {
      px += (mx - px) * 0.18;
      py += (my - py) * 0.18;
      preview.style.left = px + "px";
      preview.style.top = py + "px";
      moving = Math.abs(mx - px) + Math.abs(my - py) > 0.5;
      if (moving) requestAnimationFrame(loop);
    };
    addEventListener("pointermove", () => { if (finePointer && !moving) { moving = true; requestAnimationFrame(loop); } });
    document.querySelectorAll(".list a").forEach((a) => {
      a.addEventListener("pointerenter", () => { pimg.src = a.dataset.img; preview.classList.add("is-on"); });
      a.addEventListener("pointerleave", () => preview.classList.remove("is-on"));
    });
  }

  /* ---------- PROJECT: floating scroll arrow ----------
     Shows at the bottom of the screen from the start and fades away as soon as you scroll;
     after you stop it comes back with a short delay until the design process button is in view.
     1st click: centres the project title + text. Next click: brings the design process button into view. */
  const hint = document.querySelector(".scroll-hint");
  if (hint) {
    const page = document.querySelector(".text-page");
    const toggle = document.querySelector(".process__toggle");
    const navH = () => document.querySelector(".nav")?.getBoundingClientRect().bottom || 0;
    // visible right away at the top of the page, gone as soon as you scroll.
    // Once you stop scrolling it comes back after a short pause (the second arrow, pointing to the design process),
    // as long as the design process button is still below the screen.
    const toggleBelow = () => !toggle || toggle.getBoundingClientRect().top > innerHeight - 20;
    const nearEnd = () => scrollY + innerHeight > document.documentElement.scrollHeight - 300;   // never on top of the footer
    const show = () => hint.classList.toggle("is-on", toggleBelow() && !nearEnd());
    let idle;
    show();
    addEventListener("scroll", () => {
      hint.classList.remove("is-on");
      clearTimeout(idle);
      idle = setTimeout(show, 750);
    }, { passive: true });
    // centre a set of elements on the screen: the same space above and below
    const centre = (els) => {
      const rs = els.filter(Boolean).map((el) => el.getBoundingClientRect()).filter((r) => r.height);
      const top = Math.min(...rs.map((r) => r.top)) + scrollY, bottom = Math.max(...rs.map((r) => r.bottom)) + scrollY;
      const h = bottom - top;
      const y = h < innerHeight ? top - (innerHeight - h) / 2 : top - navH() - 20;
      scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" });
    };
    hint.addEventListener("click", () => {
      if (!page) return;
      const textTop = page.firstElementChild.getBoundingClientRect().top;
      if (textTop > navH() + 30) centre([...page.children]);          // first: the project text
      else centre([toggle]);                                             // then: the design process button
    });
  }

  /* ---------- PROJECT: design process opens under the arrow ---------- */
  document.querySelectorAll(".process").forEach((box) => {
    const btn = box.querySelector(".process__toggle");
    const label = btn.querySelector(".process__label");
    btn.addEventListener("click", () => {
      const open = box.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open);
      label.dataset.en = open ? "Hide the design process" : "Show the design process";
      label.dataset.de = open ? "Gestaltungsprozess ausblenden" : "Gestaltungsprozess zeigen";
      applyLang();
      if (open) setTimeout(() => box.querySelector(".process__grid").scrollIntoView({ behavior: "smooth", block: "start" }), 250);
      else box.querySelectorAll("video").forEach((v) => v.pause());
    });
    // process clips: play only while open and on screen (and not for people who prefer less motion)
    const vids = box.querySelectorAll("video");
    if (vids.length && "IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const io = new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting && box.classList.contains("is-open")) e.target.play().catch(() => {});
        else e.target.pause();
      }), { threshold: 0.25 });
      vids.forEach((v) => io.observe(v));
    }
  });

  /* year in footers */
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
})();
