gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const cards = gsap.utils.toArray(".c-card");

if (!reduceMotion) {
  cards.forEach((card, i) => {
    const next = cards[i + 1];
    if (!next) return; // letzte Karte bleibt stehen

    // 1) Karte oben festhalten, bis die nächste Karte oben ankommt
    ScrollTrigger.create({
      trigger: card,
      start: "top top",
      endTrigger: next,
      end: "top top",
      pin: true,
      pinSpacing: false
    });

    // 2) Während die nächste Karte hochfährt: alte Karte schrumpft, kippt und verschwindet
    gsap.to(card, {
      scale: 0.6,
      rotationX: -12,
      yPercent: -6,
      opacity: 0,
      ease: "none",
      scrollTrigger: {
        trigger: next,
        start: "top bottom",
        end: "top top",
        scrub: 0.5
      }
    });
  });
}