// Replace with your number: 91 + 10 digits, no + or spaces
const WHATSAPP_NUMBER = "919682905703";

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
  $$(".section-heading, .about-main, .about-stat, .service-card, .approach-card, .partnership-box, .careers-container, .contact-grid > *, .faq-list details, .case-card, .service-strip div, .global-copy > *, .marquee")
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

// Light / dark theme toggle
const themeBtn = $("#themeToggle");
function applyTheme(t) {
  document.documentElement.setAttribute("data-theme", t);
  if (themeBtn) {
    themeBtn.setAttribute("aria-label", t === "dark" ? "Switch to light theme" : "Switch to dark theme");
  }
  try { localStorage.setItem("diginac-theme", t); } catch (e) {}
}
if (themeBtn) {
  applyTheme(document.documentElement.getAttribute("data-theme") || "dark");
  themeBtn.addEventListener("click", () =>
    applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"));
}

// Navbar shrink, background parallax
const nav = $(".navbar");
addEventListener("scroll", () => {
  nav?.classList.toggle("scrolled", scrollY > 30);
  if (!calm) document.documentElement.style.setProperty("--sy", scrollY);
}, { passive: true });

// Cursor glow, magnetic buttons, click ripple
if (!calm && matchMedia("(pointer: fine)").matches) {
  const glow = document.createElement("div");
  glow.className = "cursor-glow";
  document.body.appendChild(glow);
  addEventListener("pointermove", (e) => {
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  }, { passive: true });

  $$(".btn-primary, .nav-cta").forEach((b) => {
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.15}px, ${(e.clientY - r.top - r.height / 2) * 0.25}px)`;
    });
    b.addEventListener("pointerleave", () => (b.style.transform = ""));
  });
}
$$(".btn").forEach((b) => {
  b.addEventListener("click", (e) => {
    const r = b.getBoundingClientRect();
    const d = Math.max(r.width, r.height);
    const s = document.createElement("span");
    s.className = "ripple";
    s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    b.appendChild(s);
    setTimeout(() => s.remove(), 650);
  });
});

// Count-up numbers
$$(".count").forEach((el) => {
  const to = +el.dataset.to;
  const run = () => {
    if (calm) { el.textContent = to; return; }
    const t0 = performance.now();
    (function step(t) {
      const p = Math.min((t - t0) / 1400, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  };
  new IntersectionObserver((es, o) => {
    if (es[0].isIntersecting) { run(); o.disconnect(); }
  }, { threshold: 0.5 }).observe(el);
});

// Animated globe
(function () {
  const canvas = $("#globe");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const D = Math.PI / 180;
  const TILT = 22 * D;

  const LAND = [
    [[-168,66],[-140,70],[-95,72],[-80,70],[-62,60],[-55,50],[-67,44],[-76,35],[-81,25],[-97,26],[-97,18],[-87,21],[-83,10],[-78,8],[-90,14],[-105,20],[-117,32],[-124,40],[-125,49],[-140,60]],
    [[-55,60],[-45,60],[-20,70],[-20,82],[-60,82],[-70,76]],
    [[-78,8],[-62,10],[-50,0],[-35,-6],[-40,-22],[-48,-28],[-58,-38],[-66,-46],[-72,-54],[-75,-45],[-72,-20],[-81,-5]],
    [[-10,36],[-9,43],[-2,48],[-5,52],[5,58],[10,64],[20,70],[30,70],[40,66],[40,48],[30,42],[26,40],[20,38],[12,38],[8,44],[-3,37]],
    [[-6,50],[-3,58],[1,53],[1,51]],
    [[-17,21],[-10,35],[10,37],[32,31],[43,12],[51,11],[40,-3],[40,-15],[35,-25],[20,-35],[12,-18],[9,-1],[-8,4],[-17,14]],
    [[26,40],[40,48],[40,66],[60,72],[100,76],[140,72],[170,68],[160,55],[142,46],[130,35],[122,30],[122,22],[108,18],[105,9],[100,2],[98,16],[92,22],[88,22],[80,10],[77,8],[73,18],[67,25],[57,25],[56,17],[43,12],[35,28],[32,31],[36,36]],
    [[130,31],[135,35],[140,41],[142,45],[140,36]],
    [[95,5],[106,-6],[115,-8],[110,-2],[102,3]],
    [[114,-22],[122,-18],[131,-12],[142,-11],[146,-19],[153,-26],[150,-37],[140,-38],[130,-32],[115,-34]],
  ];
  const inPoly = (lon, lat, p) => {
    let c = false;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
      const [xi, yi] = p[i], [xj, yj] = p[j];
      if ((yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) c = !c;
    }
    return c;
  };
  const dots = [];
  for (let lat = -80; lat <= 80; lat += 3.4) {
    const step = 3.4 / Math.max(Math.cos(lat * D), 0.2);
    for (let lon = -180; lon < 180; lon += step)
      if (LAND.some((p) => inPoly(lon, lat, p))) dots.push([lon * D, lat * D]);
  }

  // dx/dy = label offset; hq = headquarters
  const pins = [
    { name: "India (HQ)", lat: 26.85, lon: 80.95, dx: 16, dy: -20, hq: true },
    { name: "United States", lat: 40.7, lon: -74, dx: 14, dy: 18 },
    { name: "Canada", lat: 43.7, lon: -79.4, dx: -14, dy: -20 },
    { name: "United Kingdom", lat: 51.5, lon: -0.1, dx: -14, dy: -18 },
    { name: "Germany", lat: 52.5, lon: 13.4, dx: 16, dy: -20 },
    { name: "UAE", lat: 25.2, lon: 55.3, dx: -14, dy: 18 },
    { name: "Singapore", lat: 1.35, lon: 103.8, dx: 14, dy: 18 },
    { name: "Australia", lat: -33.9, lon: 151.2, dx: -14, dy: -16 },
  ];

  // Great-circle arcs from HQ to every other pin
  const vec = (lat, lon) => [Math.cos(lat) * Math.cos(lon), Math.cos(lat) * Math.sin(lon), Math.sin(lat)];
  const hq = pins[0];
  const arcs = pins.slice(1).map((p) => {
    const a = vec(hq.lat * D, hq.lon * D), b = vec(p.lat * D, p.lon * D);
    const w = Math.acos(Math.min(1, a[0]*b[0] + a[1]*b[1] + a[2]*b[2]));
    const pts = [];
    for (let i = 0; i <= 40; i++) {
      const t = i / 40, k1 = Math.sin((1 - t) * w) / Math.sin(w), k2 = Math.sin(t * w) / Math.sin(w);
      const v = [0, 1, 2].map((n) => k1 * a[n] + k2 * b[n]);
      pts.push([Math.atan2(v[1], v[0]), Math.asin(Math.max(-1, Math.min(1, v[2]))), 1 + 0.22 * Math.sin(Math.PI * t) * Math.min(1, w / 1.5)]);
    }
    return pts;
  });

  let rot = 60 * D, target = null, dragging = false, lastX = 0, visible = true, size = 0, R = 0;

  const project = (lon, lat, r = 1) => {
    const dl = lon - rot, cp = Math.cos(lat);
    return [
      r * cp * Math.sin(dl),
      r * (Math.cos(TILT) * Math.sin(lat) - Math.sin(TILT) * cp * Math.cos(dl)),
      r * (Math.sin(TILT) * Math.sin(lat) + Math.cos(TILT) * cp * Math.cos(dl)),
    ];
  };

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    size = canvas.clientWidth;
    canvas.width = canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    R = size * 0.37;
  }
  new ResizeObserver(resize).observe(canvas);
  resize();

  const roundRect = (x, y, w, h, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };

  function draw(time) {
    const light = document.documentElement.dataset.theme === "light";
    const c = size / 2;
    const dotRGB = light ? "30,90,200" : "120,180,255";
    ctx.clearRect(0, 0, size, size);

    const g = ctx.createRadialGradient(c - R * 0.3, c - R * 0.3, R * 0.1, c, c, R);
    g.addColorStop(0, light ? "rgba(40,123,255,.14)" : "rgba(40,123,255,.22)");
    g.addColorStop(1, light ? "rgba(40,123,255,.04)" : "rgba(10,25,60,.5)");
    ctx.beginPath(); ctx.arc(c, c, R, 0, 7);
    ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = `rgba(${dotRGB},.35)`; ctx.lineWidth = 1.2; ctx.stroke();

    for (const [lon, lat] of dots) {
      const [x, y, z] = project(lon, lat);
      if (z <= 0) continue;
      ctx.fillStyle = `rgba(${dotRGB},${0.15 + 0.7 * z})`;
      ctx.fillRect(c + x * R - 1, c - y * R - 1, 2.2, 2.2);
    }

    arcs.forEach((arc, i) => {
      ctx.beginPath();
      let pen = false;
      for (const [lon, lat, r] of arc) {
        const [x, y, z] = project(lon, lat, r);
        if (z <= 0) { pen = false; continue; }
        pen ? ctx.lineTo(c + x * R, c - y * R) : ctx.moveTo(c + x * R, c - y * R);
        pen = true;
      }
      ctx.strokeStyle = "rgba(34,197,94,.55)"; ctx.lineWidth = 1.2; ctx.stroke();
      const t = ((time * 0.00025 + i * 0.14) % 1) * (arc.length - 1);
      const [lon, lat, r] = arc[Math.floor(t)];
      const [x, y, z] = project(lon, lat, r);
      if (z > 0) {
        ctx.beginPath(); ctx.arc(c + x * R, c - y * R, 2.6, 0, 7);
        ctx.fillStyle = "#70e1bc"; ctx.fill();
      }
    });

    ctx.font = "600 12px 'Segoe UI', system-ui, sans-serif";
    pins.forEach((p, i) => {
      const [x, y, z] = project(p.lon * D, p.lat * D);
      if (z < 0.12) return;
      const px = c + x * R, py = c - y * R;
      const pulse = ((time * 0.0009 + i * 0.3) % 1);
      ctx.beginPath(); ctx.arc(px, py, 4 + pulse * 14, 0, 7);
      ctx.strokeStyle = `rgba(34,197,94,${0.6 * (1 - pulse)})`; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.beginPath(); ctx.arc(px, py, p.hq ? 5.5 : 4, 0, 7);
      ctx.fillStyle = p.hq ? "#55a5ff" : "#22c55e"; ctx.fill();
      ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.5; ctx.stroke();

      const w = ctx.measureText(p.name).width + 18, h = 24;
      const lx = px + p.dx, ly = py + p.dy;
      const bx = p.dx > 0 ? lx : lx - w, by = ly - h / 2;
      ctx.globalAlpha = Math.min(1, (z - 0.12) * 4);
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(lx, ly);
      ctx.strokeStyle = `rgba(${dotRGB},.7)`; ctx.lineWidth = 1; ctx.stroke();
      roundRect(bx, by, w, h, 12);
      ctx.fillStyle = light ? "rgba(255,255,255,.95)" : "rgba(8,14,26,.92)"; ctx.fill();
      ctx.strokeStyle = p.hq ? "#55a5ff" : `rgba(${dotRGB},.5)`; ctx.stroke();
      ctx.fillStyle = light ? "#0b1424" : "#f5f8ff";
      ctx.textBaseline = "middle"; ctx.fillText(p.name, bx + 9, ly + 0.5);
      ctx.globalAlpha = 1;
    });
  }

  let last = 0;
  function frame(time) {
    requestAnimationFrame(frame);
    if (!visible) return;
    const dt = Math.min(time - last, 50); last = time;
    if (target !== null) {
      let d = target - rot;
      d = Math.atan2(Math.sin(d), Math.cos(d));
      rot += d * 0.08;
    } else if (!dragging && !calm) rot += dt * 0.00012;
    draw(time);
  }
  requestAnimationFrame(frame);

  new IntersectionObserver((e) => (visible = e[0].isIntersecting)).observe(canvas);

  canvas.addEventListener("pointerdown", (e) => { dragging = true; lastX = e.clientX; target = null; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove", (e) => { if (dragging) { rot -= (e.clientX - lastX) * 0.006; lastX = e.clientX; } });
  ["pointerup", "pointercancel"].forEach((n) => canvas.addEventListener(n, () => (dragging = false)));

  // Country chips: hover or tap to rotate to that country
  const chips = $("#globeChips");
  pins.forEach((p) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = p.name;
    if (p.hq) b.className = "hq";
    const go = () => (target = p.lon * D);
    b.addEventListener("mouseenter", go);
    b.addEventListener("focus", go);
    b.addEventListener("click", go);
    b.addEventListener("mouseleave", () => (target = null));
    b.addEventListener("blur", () => (target = null));
    chips.appendChild(b);
  });
  if (calm) draw(0);
})();

// Button click sounds (synthesised, no audio files needed)
(function () {
  const toggle = $("#soundToggle");
  let muted = false;
  try { muted = localStorage.getItem("diginac-sound") === "off"; } catch (e) {}
  let actx;

  function tone(freq, end, start, dur, vol, type) {
    const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime + start;
    o.type = type || "sine";
    o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(end, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(actx.destination);
    o.start(t); o.stop(t + dur + 0.02);
  }

  function play(kind) {
    if (muted) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === "suspended") actx.resume();
      if (kind === "primary") { tone(520, 660, 0, 0.09, 0.14); tone(780, 1040, 0.07, 0.14, 0.12); }
      else if (kind === "toggle") { tone(420, 760, 0, 0.14, 0.14, "triangle"); }
      else if (kind === "chip") { tone(900, 700, 0, 0.06, 0.09); }
      else { tone(560, 340, 0, 0.07, 0.13); }
    } catch (e) {}
  }

  document.addEventListener("click", (e) => {
    const el = e.target.closest("button, .btn, .nav-links a, .wa-float, summary, .footer a, [role='button']");
    if (!el || el === toggle) return;
    if (el.matches(".btn-primary, .nav-cta, .wa-float")) play("primary");
    else if (el.matches("#themeToggle, #menuToggle")) play("toggle");
    else if (el.closest("#globeChips")) play("chip");
    else play("click");
  }, true);

  if (toggle) {
    const sync = () => {
      toggle.dataset.muted = String(muted);
      toggle.setAttribute("aria-label", muted ? "Unmute click sounds" : "Mute click sounds");
    };
    sync();
    toggle.addEventListener("click", () => {
      muted = !muted;
      try { localStorage.setItem("diginac-sound", muted ? "off" : "on"); } catch (e) {}
      sync();
      play("toggle");
    });
  }
})();

// Preloader
(function () {
  const pre = $("#preloader");
  if (!pre) return;
  const started = performance.now();
  const hide = () => setTimeout(() => {
    pre.classList.add("done");
    setTimeout(() => pre.remove(), 700);
  }, Math.max(0, 1300 - (performance.now() - started)));
  if (document.readyState === "complete") hide();
  else addEventListener("load", hide);
})();

// Word-by-word heading reveal
if (!calm && "IntersectionObserver" in window) {
  $$(".section-heading h2, .global-copy h2").forEach((h2) => {
    let i = 0;
    [...h2.childNodes].forEach((node) => {
      if (node.nodeType === 3) {
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach((tok) => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(" ")); return; }
          const w = document.createElement("span");
          w.className = "w"; w.style.setProperty("--i", i++); w.textContent = tok;
          frag.appendChild(w);
        });
        node.replaceWith(frag);
      } else if (node.nodeType === 1) {
        node.classList.add("w"); node.style.setProperty("--i", i++);
      }
    });
  });
}

// Hero network background
(function () {
  const hero = $(".hero");
  if (!hero || calm) return;
  const cv = document.createElement("canvas");
  cv.className = "hero-network";
  hero.prepend(cv);
  const ctx = cv.getContext("2d");
  let w = 0, h = 0, nodes = [], visible = true;
  const mouse = { x: -999, y: -999 };

  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    w = hero.clientWidth; h = hero.clientHeight;
    cv.width = w * dpr; cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(70, Math.round((w * h) / (innerWidth < 700 ? 22000 : 15000)));
    nodes = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
    }));
  }
  new ResizeObserver(size).observe(hero);
  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  hero.addEventListener("pointerleave", () => (mouse.x = mouse.y = -999));
  new IntersectionObserver((e) => (visible = e[0].isIntersecting)).observe(hero);

  (function loop() {
    requestAnimationFrame(loop);
    if (!visible) return;
    const rgb = document.documentElement.dataset.theme === "light" ? "30,90,200" : "110,170,255";
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx; a.y += a.vy;
      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;
      ctx.beginPath(); ctx.arc(a.x, a.y, 1.6, 0, 7);
      ctx.fillStyle = `rgba(${rgb},.6)`; ctx.fill();
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 120) {
          ctx.strokeStyle = `rgba(${rgb},${0.22 * (1 - d / 120)})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (dm < 160) {
        ctx.strokeStyle = `rgba(112,225,188,${0.5 * (1 - dm / 160)})`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
    }
  })();
})();

// Section dots navigation
(function () {
  const labels = { home: "Home", about: "About", services: "Services", approach: "Approach", work: "Work", global: "Global", partnerships: "Partners", careers: "Careers", faq: "FAQ", contact: "Contact" };
  const secs = [...$$("main section[id]")].filter((s) => labels[s.id]);
  if (!secs.length) return;
  const nav = document.createElement("nav");
  nav.className = "dots-nav";
  nav.setAttribute("aria-label", "Page sections");
  const btns = secs.map((s) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", labels[s.id]);
    b.innerHTML = `<span>${labels[s.id]}</span>`;
    b.addEventListener("click", () => s.scrollIntoView({ behavior: calm ? "auto" : "smooth" }));
    nav.appendChild(b);
    return b;
  });
  document.body.appendChild(nav);
  const update = () => {
    let idx = 0;
    secs.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.45) idx = i; });
    btns.forEach((b, i) => b.classList.toggle("active", i === idx));
  };
  addEventListener("scroll", update, { passive: true });
  update();
})();

// Subtle 3D tilt on cards
if (!calm && matchMedia("(pointer: fine)").matches) {
  $$(".service-card, .case-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg) translateY(-6px)`;
    });
    card.addEventListener("pointerleave", () => (card.style.transform = ""));
  });
}
