// Replace with your number: 91 + 10 digits, no + or spaces
const WHATSAPP_NUMBER = "918604966546";

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function openWhatsApp(message) {
  const number = WHATSAPP_NUMBER.replace(/\D/g, "");
  if (!/^\d{10,15}$/.test(number)) {
    alert("Please configure your WhatsApp number in script.js first.");
    return;
  }
  window.location.href = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

const enquiry = (topic) =>
  `Hello Diginac Technologies,\n\nI would like to connect with your team regarding: ${topic}.\n\nPlease share more details.`;

// Floating WhatsApp button
const floatBtn = document.createElement("a");
floatBtn.href = "#";
floatBtn.className = "wa-float";
floatBtn.textContent = "Chat on WhatsApp";
floatBtn.addEventListener("click", (e) => {
  e.preventDefault();
  openWhatsApp(enquiry("a general enquiry"));
});
document.body.appendChild(floatBtn);

// WhatsApp links
$$(".whatsapp-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const card = link.closest(".service-card");
    const topic = card
      ? card.querySelector("h3").textContent.trim()
      : link.textContent.replace("↗", "").trim();
    openWhatsApp(enquiry(topic));
  });
});

// Contact form
$("#contactForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const [name, email, service, message] = ["name", "email", "service", "message"]
    .map((id) => document.getElementById(id).value.trim());
  if (!name || !service || !message) {
    alert("Please fill in all required fields.");
    return;
  }
  openWhatsApp(`Hello Diginac Technologies!\n\nI would like to make an enquiry.\n\nName: ${name}\nEmail: ${email || "Not provided"}\nService: ${service}\n\nProject Details:\n${message}`);
});

// Mobile menu
const menuToggle = $("#menuToggle");
const navLinks = $("#navLinks");
function setMenu(open) {
  navLinks.classList.toggle("active", open);
  menuToggle.setAttribute("aria-expanded", String(open));
}
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("active")));
  document.addEventListener("click", (e) => {
    if (!menuToggle.contains(e.target) &&
        (!navLinks.contains(e.target) || e.target.closest("a"))) setMenu(false);
  });
}

// Copyright year
const year = $("#currentYear");
if (year) year.textContent = new Date().getFullYear();

// Scroll progress bar and active menu link
const bar = document.createElement("div");
bar.className = "progress-bar";
document.body.appendChild(bar);
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  let current = "home";
  $$("main section[id]").forEach((s) => {
    if (s.getBoundingClientRect().top < innerHeight * 0.4) current = s.id;
  });
  $$(".nav-links a:not(.nav-cta)").forEach((a) =>
    a.classList.toggle("current", a.getAttribute("href") === `#${current}`));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Rotating hero word
const word = $(".hero h1 .gradient-text");
if (word && !calm) {
  const words = ["Experiences", "Platforms", "Products", "Solutions"];
  let i = 0;
  setInterval(() => {
    word.classList.add("swap");
    setTimeout(() => {
      word.textContent = words[(i = (i + 1) % words.length)];
      word.classList.remove("swap");
    }, 350);
  }, 2800);
}

// Reveal on scroll
if (!calm && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  $$(".section-heading, .about-main, .about-stat, .service-card, .approach-card, .partnership-box, .careers-container, .contact-grid > *, .faq-list details")
    .forEach((el) => {
      el.classList.add("reveal");
      el.style.animationDelay = `${([...el.parentElement.children].indexOf(el) % 4) * 90}ms`;
      observer.observe(el);
    });
}

// Card spotlight
$$(".service-card").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--x", `${e.clientX - r.left}px`);
    card.style.setProperty("--y", `${e.clientY - r.top}px`);
  });
});

// Hero card tilt (mouse only)
const visual = $(".hero-visual");
const heroCard = $(".main-visual-card");
if (visual && heroCard && !calm && matchMedia("(pointer: fine)").matches) {
  visual.addEventListener("pointermove", (e) => {
    const r = visual.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    heroCard.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
  });
  visual.addEventListener("pointerleave", () => (heroCard.style.transform = ""));
}