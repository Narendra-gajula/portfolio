// ---------- Config ----------
const CYAN = "#00D2FF";
const VIOLET = "#7B2FF7";
const roles = ["CS & AI Student", "Web Developer", "ML Enthusiast", "Problem Solver"];
const skillRadar = [
  { skill: "Python", value: 80 },
  { skill: "JavaScript", value: 75 },
  { skill: "DSA", value: 78 },
  { skill: "ML/AI", value: 70 },
  { skill: "CSS/HTML", value: 85 },
  { skill: "MySQL", value: 65 },
];

// ---------- Navbar scroll state ----------
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 40) navbar.classList.add("scrolled");
  else navbar.classList.remove("scrolled");
});

// ---------- Smooth scroll + active nav ----------
const navButtons = document.querySelectorAll(".nav-btn, .mobile-nav-btn, [data-target]");
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const iconMenu = document.getElementById("iconMenu");
const iconClose = document.getElementById("iconClose");

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
  mobileMenu.classList.remove("open");
  iconMenu.style.display = "block";
  iconClose.style.display = "none";
}

navButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-target");
    if (target) scrollToSection(target);
  });
});

menuToggle.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.toggle("open");
  iconMenu.style.display = isOpen ? "none" : "block";
  iconClose.style.display = isOpen ? "block" : "none";
});

// Active section highlighting
const sections = document.querySelectorAll(".section[id]");
const navLinkButtons = document.querySelectorAll(".nav-btn");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinkButtons.forEach(b => b.classList.remove("active"));
      const match = document.querySelector(`.nav-btn[data-target="${entry.target.id}"]`);
      if (match) match.classList.add("active");
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => sectionObserver.observe(s));

// ---------- Scroll reveal ----------
const revealEls = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObserver.observe(el));

// ---------- Typing effect ----------
const typedEl = document.getElementById("typed");
let roleIdx = 0, charIdx = 0, deleting = false;

function typeLoop() {
  const current = roles[roleIdx];
  if (!deleting) {
    charIdx++;
    typedEl.textContent = current.slice(0, charIdx);
    if (charIdx === current.length) {
      setTimeout(() => { deleting = true; typeLoop(); }, 1500);
      return;
    }
  } else {
    charIdx--;
    typedEl.textContent = current.slice(0, charIdx);
    if (charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
    }
  }
  setTimeout(typeLoop, deleting ? 50 : 80);
}
typeLoop();

// ---------- Radar chart (pure SVG) ----------
function buildRadarChart() {
  const container = document.getElementById("radarChart");
  const size = 320;
  const center = size / 2;
  const maxR = size / 2 - 50;
  const levels = 4;
  const n = skillRadar.length;
  const angleStep = (Math.PI * 2) / n;

  function pointFor(i, valueRatio) {
    const angle = angleStep * i - Math.PI / 2;
    const r = maxR * valueRatio;
    return [center + r * Math.cos(angle), center + r * Math.sin(angle)];
  }

  let svg = `<svg viewBox="0 0 ${size} ${size}" width="100%" height="280" xmlns="http://www.w3.org/2000/svg">`;

  // grid rings
  for (let lvl = 1; lvl <= levels; lvl++) {
    const ratio = lvl / levels;
    let pts = [];
    for (let i = 0; i < n; i++) pts.push(pointFor(i, ratio).join(","));
    svg += `<polygon points="${pts.join(" ")}" fill="none" stroke="#1A2040" stroke-width="1"/>`;
  }
  // spokes
  for (let i = 0; i < n; i++) {
    const [x, y] = pointFor(i, 1);
    svg += `<line x1="${center}" y1="${center}" x2="${x}" y2="${y}" stroke="#1A2040" stroke-width="1"/>`;
  }
  // data polygon
  let dataPts = skillRadar.map((d, i) => pointFor(i, d.value / 100).join(","));
  svg += `<polygon points="${dataPts.join(" ")}" fill="${CYAN}" fill-opacity="0.15" stroke="${CYAN}" stroke-width="2"/>`;
  // data points
  skillRadar.forEach((d, i) => {
    const [x, y] = pointFor(i, d.value / 100);
    svg += `<circle cx="${x}" cy="${y}" r="3" fill="${CYAN}"/>`;
  });
  // labels
  skillRadar.forEach((d, i) => {
    const [x, y] = pointFor(i, 1.18);
    svg += `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle">${d.skill}</text>`;
  });

  svg += `</svg>`;
  container.innerHTML = svg;
}
buildRadarChart();