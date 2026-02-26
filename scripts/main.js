history.scrollRestoration = "manual";

window.addEventListener("DOMContentLoaded", () => {
  window.addEventListener("load", () => {
    window.scrollTo(0, 0);
    gsap.to(".header", { y: 0, duration: 1, ease: "power3.out" });
  });

  // --------------------------------------
  // ABOUT
  // --------------------------------------
  const aboutSection = document.getElementById("aboutSection");
  const aboutPanel = document.querySelector(".about-panel");

  if (aboutSection && aboutPanel) {
    new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            aboutPanel.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 },
    ).observe(aboutSection);
  }

  // --------------------------------------
  // PROCESS
  // --------------------------------------
  const processItems = document.querySelectorAll(".process-item");
  new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          processItems.forEach((item, i) =>
            setTimeout(() => item.classList.add("active"), i * 300),
          );
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.8 },
  ).observe(document.querySelector(".process"));

  // --------------------------------------
  // METERIAL
  // --------------------------------------
  const reveals = document.querySelectorAll(".reveal-left, .reveal-right");
  reveals.forEach((el) => {
    new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("active");
        });
      },
      { threshold: 0.4 },
    ).observe(el);
  });

  // --------------------------------------
  // METERIAL 3D
  // --------------------------------------
  const container = document.querySelector(".material-img");
  if (container) {
    const image = container.querySelector("img");
    container.addEventListener("mousemove", (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rotateX = (y / rect.height - 0.5) * -20;
      const rotateY = (x / rect.width - 0.5) * 20;
      gsap.to(image, {
        rotateX,
        rotateY,
        scale: 1.05,
        duration: 0.3,
        ease: "power2.out",
      });
    });
    container.addEventListener("mouseleave", () => {
      gsap.to(image, {
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        duration: 0.6,
        ease: "power3.out",
      });
    });
  }
});
