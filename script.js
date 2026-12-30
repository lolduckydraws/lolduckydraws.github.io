/*
  DUCKY PORTFOLIO — CONTENT EDITING
  1) Put your artwork in the /assets folder.
  2) Change each image value below to its filename, e.g. "assets/my-artwork.jpg".
  3) Add or remove project objects as needed.
  4) Replace the sample reviews with genuine client feedback and permission.
*/
const projects = [
  { title: "Character illustration", category: "illustration", type: "Illustration", image: "", description: "Custom character artwork" },
  { title: "Minecraft creator art", category: "minecraft", type: "Minecraft", image: "", description: "Character and creator visuals" },
  { title: "Channel identity", category: "branding", type: "Branding", image: "", description: "Visual identity and assets" },
  { title: "Thumbnail design", category: "thumbnails", type: "Thumbnails", image: "", description: "Creator-focused visual design" },
  { title: "Expressive portrait", category: "illustration", type: "Illustration", image: "", description: "Commissioned portrait artwork" },
  { title: "Community graphics", category: "branding", type: "Branding", image: "", description: "Graphics for online communities" }
];

// Replace these examples with real client reviews before publishing.
const reviews = [
  { quote: "Add a real client review here. Keep their wording exactly as they gave it to you.", name: "Client name", detail: "Commission type" },
  { quote: "A short, specific review helps visitors understand what it is like to work with you.", name: "Client name", detail: "Commission type" },
  { quote: "Only publish feedback you actually received and have permission to share.", name: "Client name", detail: "Commission type" }
];

const grid = document.querySelector("#workGrid");
let visibleProjects = [...projects];
let currentIndex = 0;
let zoom = 1;
let startPoint = null;

function renderProjects(items) {
  visibleProjects = items;
  grid.innerHTML = items.map((p, i) => `
    <article class="work-card reveal visible" data-index="${i}" tabindex="0" role="button" aria-label="View ${p.title}">
      <div class="work-image">
        ${p.image ? `<img src="${p.image}" alt="${p.title}" loading="lazy">` : `<div class="work-placeholder"><span>ADD YOUR<br>ARTWORK HERE</span></div>`}
      </div>
      <div class="work-meta"><div><h3>${p.title}</h3><p>${p.description}</p></div><span>↗</span></div>
    </article>`).join("");
  grid.querySelectorAll(".work-card").forEach((card, order) => {\n    card.style.setProperty("--reveal-order", order);
    const open = () => openLightbox(Number(card.dataset.index));
    card.addEventListener("click", open);
    card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  });
}
renderProjects(projects);

document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
  button.classList.add("active");
  const category = button.dataset.filter;
  renderProjects(category === "all" ? projects : projects.filter(p => p.category === category));
}));

document.querySelector("#reviewsGrid").innerHTML = reviews.map(r => `
  <article class="review-card reveal"><div><div class="stars">★★★★★</div><p class="review-quote">“${r.quote}”</p></div><div class="review-author">${r.name} · ${r.detail}</div></article>`).join("");

const lightbox = document.querySelector("#lightbox");
const lbImage = document.querySelector("#lightboxImage");
const lbPlaceholder = document.querySelector("#lightboxPlaceholder");
const stage = document.querySelector(".lightbox-stage");
function showProject() {
  const p = visibleProjects[currentIndex];
  document.querySelector("#lightboxTitle").textContent = `${p.title} — ${p.type}`;
  zoom = 1; lbImage.style.transform = "scale(1)"; stage.classList.remove("zoomed");
  if (p.image) {
    lbImage.src = p.image; lbImage.alt = p.title; lbImage.classList.add("loaded"); lbPlaceholder.classList.remove("show");
  } else {
    lbImage.classList.remove("loaded"); lbPlaceholder.textContent = `${p.title} — add an image in script.js`; lbPlaceholder.classList.add("show");
  }
}
function openLightbox(index) { currentIndex = index; showProject(); lightbox.classList.add("open"); lightbox.setAttribute("aria-hidden","false"); document.body.style.overflow="hidden"; }
function closeLightbox() { lightbox.classList.remove("open"); lightbox.setAttribute("aria-hidden","true"); document.body.style.overflow=""; }
function move(delta) { currentIndex = (currentIndex + delta + visibleProjects.length) % visibleProjects.length; showProject(); }
document.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
document.querySelector(".lightbox-prev").addEventListener("click", () => move(-1));
document.querySelector(".lightbox-next").addEventListener("click", () => move(1));
lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", e => { if (!lightbox.classList.contains("open")) return; if (e.key === "Escape") closeLightbox(); if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); });
stage.addEventListener("click", () => { if (!lbImage.classList.contains("loaded")) return; zoom = zoom === 1 ? 2 : 1; lbImage.style.transform = `scale(${zoom})`; stage.classList.toggle("zoomed", zoom > 1); });
stage.addEventListener("wheel", e => { if (!lbImage.classList.contains("loaded")) return; e.preventDefault(); zoom = Math.min(3, Math.max(1, zoom + (e.deltaY < 0 ? .2 : -.2))); lbImage.style.transform = `scale(${zoom})`; stage.classList.toggle("zoomed", zoom > 1); }, {passive:false});

const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);} }), {threshold:.12});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
document.querySelector("#year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
menuButton.addEventListener("click", () => {
  const nav = document.querySelector(".desktop-nav");
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  if (!isOpen) {
    nav.style.cssText = "display:flex;position:absolute;top:68px;left:0;right:0;padding:25px 6vw;background:#101110;flex-direction:column;gap:22px;border-bottom:1px solid #333";
  } else nav.style.cssText = "";
});
document.querySelectorAll(".desktop-nav a").forEach(a => a.addEventListener("click", () => { if(innerWidth<=700){document.querySelector(".desktop-nav").style.cssText="";menuButton.setAttribute("aria-expanded","false");} }));
