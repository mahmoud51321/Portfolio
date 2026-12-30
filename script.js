// ================================
// Theme
// ================================

const body = document.body;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector(".theme-icon");

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
  body.classList.add("dark");
}

updateThemeIcon();

themeToggle.addEventListener("click", () => {
  const isDark = body.classList.toggle("dark");

  localStorage.setItem(
    "portfolio-theme",
    isDark ? "dark" : "light"
  );

  updateThemeIcon();
});

function updateThemeIcon() {
  themeIcon.textContent = body.classList.contains("dark")
    ? "☾"
    : "☼";
}


// ================================
// Mobile Menu
// ================================

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");

  menuToggle.setAttribute(
    "aria-expanded",
    isOpen
  );
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");

    menuToggle.setAttribute(
      "aria-expanded",
      "false"
    );
  });
});


// ================================
// Typing Effect
// ================================

const typedRole = document.getElementById("typedRole");

const roles = [
  "Front-End Developer",
  "React Developer",
  "Web Developer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeRole() {
  const currentRole = roles[roleIndex];

  if (!deleting) {
    charIndex++;

    typedRole.textContent =
      currentRole.slice(0, charIndex);

    if (charIndex === currentRole.length) {
      deleting = true;

      setTimeout(typeRole, 1500);
      return;
    }
  } else {
    charIndex--;

    typedRole.textContent =
      currentRole.slice(0, charIndex);

    if (charIndex === 0) {
      deleting = false;

      roleIndex =
        (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(
    typeRole,
    deleting ? 55 : 95
  );
}

typeRole();


// ================================
// Reveal On Scroll
// ================================

const revealItems =
  document.querySelectorAll(".reveal");

const revealObserver =
  new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("visible");

        revealObserver.unobserve(
          entry.target
        );
      });
    },
    {
      threshold: 0.12
    }
  );

if ("IntersectionObserver" in window) {
  revealItems.forEach(item => {
    revealObserver.observe(item);
  });
} else {
  revealItems.forEach(item => {
    item.classList.add("visible");
  });
}


// ================================
// Active Navigation
// ================================

const sections =
  document.querySelectorAll("main section[id]");

const navLinks =
  document.querySelectorAll(".nav-link");

const sectionObserver =
  new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        navLinks.forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") ===
              `#${entry.target.id}`
          );
        });
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px"
    }
  );

sections.forEach(section => {
  sectionObserver.observe(section);
});


// ================================
// Header Scroll Effect
// ================================

const header =
  document.querySelector(".header");

window.addEventListener("scroll", () => {
  header.classList.toggle(
    "scrolled",
    window.scrollY > 20
  );
});


// ================================
// Project Filters
// ================================

const filters =
  document.querySelectorAll(".filter");

const projectCards =
  document.querySelectorAll(".project-card");

filters.forEach(filter => {
  filter.addEventListener("click", () => {

    filters.forEach(button => {
      button.classList.remove("active");
    });

    filter.classList.add("active");

    const selected =
      filter.dataset.filter;

    projectCards.forEach(card => {

      const matches =
        selected === "all" ||
        card.dataset.category === selected;

      card.classList.toggle(
        "hidden",
        !matches
      );

      if (matches) {
        card.animate(
          [
            {
              opacity: 0,
              transform: "translateY(12px)"
            },
            {
              opacity: 1,
              transform: "translateY(0)"
            }
          ],
          {
            duration: 350,
            easing: "ease-out"
          }
        );
      }
    });
  });
});


// ================================
// Contact Form - EmailJS
// ================================

const contactForm =
  document.getElementById("contactForm");

const formNote =
  document.getElementById("formNote");

if (contactForm) {
contactForm.addEventListener(
  "submit",
  event => {
    event.preventDefault();

    const submitButton =
      contactForm.querySelector(
        ".submit-btn"
      );

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    emailjs
      .sendForm(
        "service_y48upka",
        "template_0lwajxw",
        contactForm
      )
      .then(() => {

        formNote.textContent =
          "Message sent successfully! I'll get back to you soon.";

        formNote.style.color = "green";

        contactForm.reset();

        submitButton.disabled = false;

        submitButton.innerHTML =
          'Send Message <span>↗</span>';
      })
      .catch(error => {

        console.error(
          "EmailJS Error:",
          error
        );

        formNote.textContent =
          "The form did not send. Please email me at mahmoud.elsayed.frontend@gmail.com.";

        formNote.style.color = "red";

        submitButton.disabled = false;

        submitButton.innerHTML =
          'Send Message <span>↗</span>';
      });
  }
);
}


// ================================
// Footer Year
// ================================

document.getElementById("year").textContent =
  new Date().getFullYear();


// ================================
// Cursor Glow
// ================================

const glow =
  document.querySelector(".cursor-glow");

window.addEventListener(
  "pointermove",
  event => {

    if (window.innerWidth <= 900) {
      return;
    }

    glow.style.left =
      `${event.clientX}px`;

    glow.style.top =
      `${event.clientY}px`;
  }
);