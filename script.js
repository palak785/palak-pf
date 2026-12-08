
// 1. Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// 2. Animate sections when scrolling
const sections = document.querySelectorAll(
    '.about, .projects, .contact, .project-card'
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.15
});

sections.forEach(section => {
    section.classList.add('reveal');
    observer.observe(section);
});

// 3. Interactive project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => {
        card.classList.toggle('selected');
    });
});

// 4. Welcome message in browser console
console.log("Welcome to Palak's Portfolio!");


// ===== FUTURISTIC FLOATING PARTICLES =====

const hero = document.querySelector(".hero");

if (hero && !hero.querySelector(".particle-layer")) {
    const particleLayer = document.createElement("div");
    particleLayer.className = "particle-layer";
    particleLayer.setAttribute("aria-hidden", "true");
    hero.prepend(particleLayer);

    for (let i = 0; i < 24; i++) {
        const particle = document.createElement("span");

        particle.className = "particle";

        particle.style.left = Math.random() * 100 + "%";
        particle.style.top = Math.random() * 100 + "%";
        particle.style.animationDelay = Math.random() * 6 + "s";
        particle.style.animationDuration =
            (5 + Math.random() * 6) + "s";

        particleLayer.appendChild(particle);
    }
}


// Reveal skill cards while scrolling

const skillCards = document.querySelectorAll(".skill-card");

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            skillObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

skillCards.forEach((card) => {
    skillObserver.observe(card);
});


const backToTop = document.getElementById("backToTop");

if (backToTop) {
  backToTop.addEventListener("click", function () {
    window.scrollTo(0, 0);
  });
}


const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

if (cursorDot && cursorOutline) {
  let mouseX = 0;
  let mouseY = 0;

  let outlineX = 0;
  let outlineY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    cursorDot.style.left = mouseX + "px";
    cursorDot.style.top = mouseY + "px";
  });

  function animateCursor() {
    outlineX += (mouseX - outlineX) * 0.15;
    outlineY += (mouseY - outlineY) * 0.15;

    cursorOutline.style.left = outlineX + "px";
    cursorOutline.style.top = outlineY + "px";

    requestAnimationFrame(animateCursor);
  }

  animateCursor();
}


const interactiveElements = document.querySelectorAll(
  "a, button, .project-card, .skill-card"
);

interactiveElements.forEach((element) => {
  element.addEventListener("mouseenter", () => {
    cursorOutline.style.width = "55px";
    cursorOutline.style.height = "55px";
    cursorOutline.style.background = "rgba(255, 140, 50, 0.12)";
  });

  element.addEventListener("mouseleave", () => {
    cursorOutline.style.width = "35px";
    cursorOutline.style.height = "35px";
    cursorOutline.style.background = "transparent";
  });
});


const magneticButtons = document.querySelectorAll(
  ".connect-btn, .hero button"
);

magneticButtons.forEach((button) => {
  button.addEventListener("mousemove", (e) => {
    const rect = button.getBoundingClientRect();

    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    button.style.transform =
      `translate(${x * 0.12}px, ${y * 0.12}px)`;
  });

  button.addEventListener("mouseleave", () => {
    button.style.transform = "translate(0, 0)";
  });
});


const revealElements = document.querySelectorAll(
  ".about-me, .skills-grid, .project-card, .connect-section"
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealElements.forEach((element) => {
  element.classList.add("reveal");
  revealObserver.observe(element);
});

// 3D Project Card Tilt Effect
const tiltCards = document.querySelectorAll(".project-card");

tiltCards.forEach(card => {
  card.addEventListener("mousemove", e => {
    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 10;
    const rotateX = (0.5 - (y / rect.height)) * 10;

    card.style.transform =
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});