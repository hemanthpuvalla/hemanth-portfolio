const glow = document.querySelector(".cursor-glow");
const canUseGlow =
  glow &&
  !window.matchMedia("(hover: none), (pointer: coarse)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canUseGlow) {
  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;
  let rafId = null;
  let idleTimer = null;

  const tick = () => {
    currentX += (targetX - currentX) * 0.14;
    currentY += (targetY - currentY) * 0.14;
    glow.style.setProperty("--x", `${currentX}px`);
    glow.style.setProperty("--y", `${currentY}px`);

    if (Math.abs(targetX - currentX) > 0.25 || Math.abs(targetY - currentY) > 0.25) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  };

  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType === "touch" || window.innerWidth <= 780) return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!glow.classList.contains("is-active")) {
        currentX = targetX;
        currentY = targetY;
        glow.classList.add("is-active");
      }
      if (!rafId) rafId = requestAnimationFrame(tick);
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        glow.classList.remove("is-active");
      }, 900);
    },
    { passive: true }
  );

  document.addEventListener("mouseleave", () => {
    clearTimeout(idleTimer);
    glow.classList.remove("is-active");
  });
}

const revealItems = document.querySelectorAll(".project-card, .timeline article, .skill-grid span, .intro, .contact");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

revealItems.forEach((item) => {
  item.classList.add("reveal");
  observer.observe(item);
});

const projectCards = document.querySelectorAll(".project-card");
const isTouchDevice = () => window.matchMedia("(hover: none), (pointer: coarse)").matches;

projectCards.forEach((card) => {
  card.addEventListener("click", (event) => {
    if (!isTouchDevice()) return;
    if (!card.classList.contains("is-active")) {
      event.preventDefault();
      projectCards.forEach((other) => other.classList.remove("is-active"));
      card.classList.add("is-active");
    }
  });
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".project-card")) {
    projectCards.forEach((card) => card.classList.remove("is-active"));
  }
});

const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
const navTargets = navLinks
  .map((link) => {
    const id = link.getAttribute("href").slice(1);
    const el = document.getElementById(id);
    return el ? { link, el } : null;
  })
  .filter(Boolean);

if (navTargets.length > 0) {
  const updateActiveNav = () => {
    const offset = window.scrollY + 140;
    let current = navTargets[0];
    for (const item of navTargets) {
      if (item.el.offsetTop <= offset) {
        current = item;
      }
    }
    navLinks.forEach((a) => a.classList.remove("is-active"));
    current.link.classList.add("is-active");
  };

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();
}
