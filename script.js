/* ============================================================
   SANTHOSH REDDY PORTFOLIO
   Interactions
   ============================================================ */

/* ── SCROLL PROGRESS ─────────────────────────────────────── */

const scrollProgress = document.getElementById("scrollProgress");

window.addEventListener(
  "scroll",
  () => {
    const total =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;

    if (total > 0) {
      const progress = (window.scrollY / total) * 100;

      scrollProgress.style.width = progress + "%";
    }
  },
  { passive: true },
);

/* ── CURSOR GLOW ─────────────────────────────────────────── */

const cursorGlow = document.getElementById("cursorGlow");

if (cursorGlow && window.matchMedia("(hover: hover)").matches) {
  document.addEventListener("mousemove", (event) => {
    cursorGlow.style.left = event.clientX + "px";

    cursorGlow.style.top = event.clientY + "px";
  });
} else if (cursorGlow) {
  cursorGlow.style.display = "none";
}

/* ── NAVBAR ──────────────────────────────────────────────── */

const navbar = document.getElementById("navbar");

const navToggle = document.getElementById("navToggle");

const navMenu = document.getElementById("navMenu");

let lastScroll = 0;

window.addEventListener(
  "scroll",
  () => {
    const current = window.pageYOffset;

    navbar.classList.toggle("scrolled", current > 60);

    if (current > lastScroll && current > 400) {
      navbar.style.transform = "translateY(-100%)";
    } else {
      navbar.style.transform = "translateY(0)";
    }

    lastScroll = current;
  },
  { passive: true },
);

/* ── MOBILE MENU ─────────────────────────────────────────── */

if (navToggle) {
  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("open");

    navMenu.classList.toggle("open");
  });
}

/* ── CLOSE MOBILE MENU ──────────────────────────────────── */

document.querySelectorAll(".nav-link, .nav-cta").forEach((link) => {
  link.addEventListener("click", () => {
    navToggle.classList.remove("open");

    navMenu.classList.remove("open");
  });
});

/* ── ACTIVE NAVIGATION ──────────────────────────────────── */

const sections = document.querySelectorAll("section[id]");

const navLinks = document.querySelectorAll(".nav-link");

function updateActiveNav() {
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const top = section.offsetTop - 120;

    const bottom = top + section.offsetHeight;

    const id = section.getAttribute("id");

    if (scrollY >= top && scrollY < bottom) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
      });

      const active = document.querySelector(`.nav-link[href="#${id}"]`);

      if (active) {
        active.classList.add("active");
      }
    }
  });
}

window.addEventListener("scroll", updateActiveNav, { passive: true });

/* ── SMOOTH SCROLL ───────────────────────────────────────── */

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (event) {
    const target = document.querySelector(this.getAttribute("href"));

    if (!target) {
      return;
    }

    event.preventDefault();

    const offset = target.offsetTop - 80;

    window.scrollTo({
      top: offset,

      behavior: "smooth",
    });
  });
});

/* ── SCROLL REVEAL ───────────────────────────────────────── */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,

      rootMargin: "0px 0px -40px 0px",
    },
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("visible");
  });
}

/* ── 3D CARD TILT ────────────────────────────────────────── */

const tiltCards = document.querySelectorAll(
  ".skill-card, .project-card, .stat-card, .certification-card",
);

tiltCards.forEach((card) => {
  card.addEventListener("mousemove", function (event) {
    const rect = this.getBoundingClientRect();

    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 8;

    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 8;

    this.style.transform = `perspective(800px)
                 rotateY(${x}deg)
                 rotateX(${-y}deg)
                 translateY(-4px)`;
  });

  card.addEventListener("mouseleave", function () {
    this.style.transform = "";
  });
});

/* ── TYPING EFFECT ───────────────────────────────────────── */

function typeWriter(element, words, speed = 90, pause = 2200) {
  let wordIndex = 0;

  let charIndex = 0;

  let deleting = false;

  function tick() {
    const currentWord = words[wordIndex];

    element.textContent = currentWord.substring(0, charIndex);

    if (!deleting && charIndex === currentWord.length) {
      setTimeout(() => {
        deleting = true;

        tick();
      }, pause);

      return;
    }

    if (deleting && charIndex === 0) {
      deleting = false;

      wordIndex = (wordIndex + 1) % words.length;
    }

    charIndex += deleting ? -1 : 1;

    setTimeout(tick, deleting ? speed / 2 : speed);
  }

  tick();
}

const typedElement = document.getElementById("typedRole");

if (typedElement) {
  typeWriter(
    typedElement,

    [
      "Full Stack Developer",
      "Python Developer",
      "Backend Developer",
      "Django Developer",
      "FastAPI Developer",
    ],

    90,

    2200,
  );
}

/* ── BUTTON RIPPLE ───────────────────────────────────────── */

document.querySelectorAll(".btn").forEach((button) => {
  button.addEventListener("click", function (event) {
    const ripple = document.createElement("span");

    const rect = this.getBoundingClientRect();

    const size = Math.max(rect.width, rect.height);

    ripple.style.cssText = `
                    position: absolute;
                    pointer-events: none;
                    width: ${size}px;
                    height: ${size}px;
                    border-radius: 50%;
                    background: rgba(255,255,255,.25);
                    left: ${event.clientX - rect.left - size / 2}px;
                    top: ${event.clientY - rect.top - size / 2}px;
                    transform: scale(0);
                    animation:
                        btnRipple .6s ease-out forwards;
                `;

    this.style.position = "relative";

    this.style.overflow = "hidden";

    this.appendChild(ripple);

    ripple.addEventListener("animationend", () => ripple.remove());
  });
});

/* ── RIPPLE ANIMATION ───────────────────────────────────── */

const rippleCSS = document.createElement("style");

rippleCSS.textContent = `

    @keyframes btnRipple {

        to {

            transform: scale(2.5);

            opacity: 0;

        }

    }

`;

document.head.appendChild(rippleCSS);

/* ── TIMELINE ANIMATION ─────────────────────────────────── */

const timelineItems = document.querySelectorAll(".timeline-item");

if ("IntersectionObserver" in window) {
  const timelineObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(
            () => {
              entry.target.classList.add("visible");
            },

            index * 120,
          );

          timelineObserver.unobserve(entry.target);
        }
      });
    },

    {
      threshold: 0.15,
    },
  );

  timelineItems.forEach((item) => {
    if (!item.classList.contains("reveal")) {
      item.classList.add("reveal");
    }

    timelineObserver.observe(item);
  });
}

/* ── PAGE LOAD FADE ─────────────────────────────────────── */

window.addEventListener("load", () => {
  document.body.style.opacity = "0";

  requestAnimationFrame(() => {
    document.body.style.transition = "opacity .4s ease";

    document.body.style.opacity = "1";
  });
});

/* ── CONSOLE MESSAGE ────────────────────────────────────── */

console.log(
  "%c✦ Santhosh Reddy · Portfolio",
  "color:#4F8EF7; font-size:18px; font-weight:700;",
);

console.log(
  "%c→ github.com/GUNAPATISANTHOSH",
  "color:#a78bfa; font-size:13px;",
);

console.log("%c→ santoshsantutej@gmail.com", "color:#34d399; font-size:13px;");
