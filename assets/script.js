// Dynamic Configuration Mechanism
const CONFIG = {
  footerLogoSrc: "assets/images/EaglesLogo.png"
};

const initFooterLogo = () => {
  const footerLogo = document.querySelector(".footer .logo");
  if (footerLogo) {
    footerLogo.innerHTML = "";
    
    const logoContainer = document.createElement("div");
    logoContainer.style.background = "#ffffff";
    logoContainer.style.padding = "15px 25px";
    logoContainer.style.borderRadius = "16px";
    logoContainer.style.display = "inline-flex";
    logoContainer.style.alignItems = "center";
    logoContainer.style.justifyContent = "center";
    logoContainer.style.boxShadow = "var(--shadow-sm)";
    
    const img = document.createElement("img");
    img.src = CONFIG.footerLogoSrc;
    img.alt = "Eagles One Logo";
    img.style.height = "80px";
    img.style.width = "auto";
    img.style.objectFit = "contain";
    img.style.display = "block";
    
    logoContainer.appendChild(img);
    footerLogo.appendChild(logoContainer);
    footerLogo.style.display = "inline-block";
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initFooterLogo);
} else {
  initFooterLogo();
}

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".navlinks");
if (menuBtn) {
  menuBtn.addEventListener("click", () => navLinks.classList.toggle("show"));
}

const navbar = document.querySelector(".navbar");
const syncNavbarState = () => {
  if (navbar) {
    navbar.classList.toggle("is-scrolled", window.scrollY > 18);
  }
};
syncNavbarState();
window.addEventListener("scroll", syncNavbarState, { passive: true });

const currentPage = window.location.pathname.split("/").pop() || "index.html";
const activePageMap = {
  "dependence-on-grid-electricity.html": "problems-solutions.html",
  "frequent-power-cuts.html": "problems-solutions.html",
  "hefty-monthly-eb-bills.html": "problems-solutions.html",
  "losing-competitive-edge.html": "problems-solutions.html",
  "power-outages-disrupt-operations.html": "problems-solutions.html",
  "rising-eb-bills-eating-into-margins.html": "problems-solutions.html",
  "problems-solutions-businesses.html": "problems-solutions.html",
  "problems-solutions-homes.html": "problems-solutions.html",
};
const activePage = activePageMap[currentPage] || currentPage;
document.body.dataset.page = activePage.replace(".html", "").replace("index", "home");

document.querySelectorAll(".navlinks a").forEach((link) => {
  const linkPage = link.getAttribute("href").split("/").pop();

  if (linkPage === activePage) {
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  }
});

document.querySelectorAll(".footer-grid div:nth-child(2) a, .footer-grid div:nth-child(3) a").forEach((link) => {
  const linkPage = link.getAttribute("href")?.split("/").pop();

  if (linkPage === activePage) {
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  }
});

const motionSafe = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealTargets = document.querySelectorAll(
  ".page-banner .container, .section > .container, .highlight, .card, .premium-card, .blog-card, .problem-row, .stat, .contact-info, .form, .footer-grid > div",
);

if (motionSafe && "IntersectionObserver" in window) {
  revealTargets.forEach((target, index) => {
    target.classList.add("reveal");
    target.style.setProperty("--reveal-delay", `${Math.min(index % 6, 5) * 70}ms`);
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -60px" },
  );

  revealTargets.forEach((target) => revealObserver.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
}

if (motionSafe && window.matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".card, .service-card, .blog-card, .premium-card, .value, .stat").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty("--tilt-x", `${(-y * 5).toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${(x * 5).toFixed(2)}deg`);
      card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    });

    card.addEventListener("pointerleave", () => {
      card.style.removeProperty("--tilt-x");
      card.style.removeProperty("--tilt-y");
      card.style.removeProperty("--spot-x");
      card.style.removeProperty("--spot-y");
    });
  });

  const cursorDot = document.createElement("span");
  const cursorRing = document.createElement("span");
  cursorDot.className = "cursor-dot";
  cursorRing.className = "cursor-ring";
  cursorDot.setAttribute("aria-hidden", "true");
  cursorRing.setAttribute("aria-hidden", "true");
  document.body.append(cursorRing, cursorDot);
  document.body.classList.add("custom-cursor-ready");

  const cursor = {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
    ringX: window.innerWidth / 2,
    ringY: window.innerHeight / 2,
  };

  const activateCursor = () => document.body.classList.add("custom-cursor-active");
  const hideCursor = () => document.body.classList.remove("custom-cursor-active", "custom-cursor-hover");

  window.addEventListener(
    "pointermove",
    (event) => {
      activateCursor();
      cursor.x = event.clientX;
      cursor.y = event.clientY;
      cursorDot.style.transform = `translate3d(${cursor.x}px, ${cursor.y}px, 0) translate(-50%, -50%)`;
    },
    { passive: true },
  );
  document.addEventListener("mouseleave", hideCursor);

  const renderCursor = () => {
    cursor.ringX += (cursor.x - cursor.ringX) * 0.18;
    cursor.ringY += (cursor.y - cursor.ringY) * 0.18;
    cursorRing.style.transform = `translate3d(${cursor.ringX}px, ${cursor.ringY}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(renderCursor);
  };
  renderCursor();

  const interactiveSelector =
    "a, button, input, textarea, .card, .blog-card, .service-card, .premium-card, .service-img, .highlight, .value, .stat";
  document.querySelectorAll(interactiveSelector).forEach((item) => {
    item.addEventListener("pointerenter", () => document.body.classList.add("custom-cursor-hover"));
    item.addEventListener("pointerleave", () => document.body.classList.remove("custom-cursor-hover"));
  });

  document.querySelectorAll(".btn").forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      button.style.transform = `translate(${x * 0.08}px, ${y * 0.18}px)`;
    });
    button.addEventListener("pointerleave", () => {
      button.style.removeProperty("transform");
    });
  });
}

const heroSlides = document.querySelectorAll(".hero-slide");
if (heroSlides.length > 1) {
  let activeSlide = 0;
  setInterval(() => {
    heroSlides[activeSlide].classList.remove("active");
    activeSlide = (activeSlide + 1) % heroSlides.length;
    heroSlides[activeSlide].classList.add("active");
  }, 5200);
}
const hookTexts = document.querySelectorAll(".hook-text");
if (hookTexts.length) {
  const lines = [
    "Your hard-earned money shouldn\u2019t disappear in EB payments.",
    "Win the price war with lower energy costs.",
    "Freedom from EB, freedom for your life.",
  ];
  let i = 0;
  hookTexts.forEach((hook) => {
    hook.textContent = lines[i];
  });
  setInterval(() => {
    hookTexts.forEach((hook) => hook.classList.add("fade-out"));
    setTimeout(() => {
      i = (i + 1) % lines.length;
      hookTexts.forEach((hook) => {
        hook.textContent = lines[i];
        hook.classList.remove("fade-out");
      });
    }, 450);
  }, 3500);
}

