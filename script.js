const cards = gsap.utils.toArray(".tunnel .card");
const gap = 800;

gsap.set(cards, { xPercent: -50, yPercent: -50 });

ScrollTrigger.create({
  trigger: ".tunnel",
  start: "top top",
  end: "+=" + cards.length * 1200,
  pin: true,
  scrub: true,
  onUpdate: (self) => {
    const shift = self.progress * cards.length * gap;
    cards.forEach((card, i) => {
      const z = -i * gap + shift;           // Position in der Tiefe
      const opacity = z > 0
        ? gsap.utils.clamp(0, 1, 1 - z / 400)           // vorne: ausblenden
        : gsap.utils.clamp(0, 1, 1 + z / (gap * 2.5));  // hinten: einblenden
      gsap.set(card, { z, opacity });
    });
  }
});