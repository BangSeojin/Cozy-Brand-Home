window.addEventListener("load", () => {
  const inner = document.querySelector(".contact-inner");
  if (!inner) return;

  gsap.registerPlugin(ScrollTrigger);

  const contactAnim = gsap.from(inner, {
    y: 200,
    opacity: 0,
    duration: 0.8,
    ease: "back.out(2.0)",
    scrollTrigger: {
      trigger: inner,
      start: "top 95%",
      toggleActions: "play none none none",
    },
  });

  window.addEventListener("resize", () => {
    gsap.set(inner, { clearProps: "all" });
    contactAnim.invalidate();
    ScrollTrigger.refresh();
  });
});
