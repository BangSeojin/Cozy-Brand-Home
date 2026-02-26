gsap.registerPlugin(ScrollTrigger);

const valuePanels = gsap.utils.toArray(".values-panel");
valuePanels.pop();

valuePanels.forEach((panel) => {
  const inner = panel.querySelector(".values-inner");

  const panelHeight = panel.offsetHeight;
  const windowHeight = window.innerHeight;
  const difference = panelHeight - windowHeight;
  const fakeScrollRatio =
    difference > 0 ? difference / (difference + windowHeight) : 0;

  if (fakeScrollRatio) {
    panel.style.marginBottom = panelHeight * fakeScrollRatio + "px";
  }

  let tl = gsap.timeline({
    scrollTrigger: {
      trigger: panel,
      start: "top 10%",
      end: "bottom top",
      pin: true,
      pinSpacing: false,
      scrub: true,
    },
  });

  if (fakeScrollRatio) {
    tl.to(inner, {
      yPercent: -100,
      y: window.innerHeight,
      duration: 1 / (1 - fakeScrollRatio) - 1,
      ease: "none",
    });
  }

  tl.fromTo(
    panel,
    { scale: 1, opacity: 1 },
    { scale: 0.75, opacity: 0.4, duration: 0.9 },
  ).to(panel, { opacity: 0, duration: 0.1 });
});
