const header = document.getElementById("header");
const toggle = document.getElementById("nav-toggle");
const menu = document.getElementById("nav-menu");
const overlay = document.getElementById("overlay");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");

const MOBILE_BREAKPOINT = 768;

/* ---------- Open / close the mobile menu ---------- */
function openMenu() {
  menu.classList.add("open");
  overlay.classList.add("show");
  toggle.classList.add("open");
  toggle.setAttribute("aria-expanded", "true");
  toggle.setAttribute("aria-label", "Close menu");
  document.body.classList.add("menu-open");
}

function closeMenu() {
  menu.classList.remove("open");
  overlay.classList.remove("show");
  toggle.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Open menu");
  document.body.classList.remove("menu-open");
}

toggle.addEventListener("click", () => {
  menu.classList.contains("open") ? closeMenu() : openMenu();
});

// Close when: overlay is clicked, a link is clicked, or Escape is pressed
overlay.addEventListener("click", closeMenu);
navLinks.forEach((link) => link.addEventListener("click", closeMenu));
document.querySelector(".btn").addEventListener("click", closeMenu);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("open")) {
    closeMenu();
    toggle.focus();
  }
});

// If the window grows to desktop size while the menu is open, reset it
window.addEventListener("resize", () => {
  if (window.innerWidth > MOBILE_BREAKPOINT) closeMenu();
});

/* ---------- Shadow on the header after scrolling ---------- */
function handleScroll() {
  header.classList.toggle("scrolled", window.scrollY > 10);
}
window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

/* ---------- Highlight the link of the section in view ---------- */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`
        );
      });
    });
  },
  { rootMargin: "-45% 0px -50% 0px" } // section counts as "in view" near the middle of the screen
);

sections.forEach((section) => observer.observe(section));
