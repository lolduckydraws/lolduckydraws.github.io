/*
  DUCKY WEBSITE — EASY EDIT GUIDE
  --------------------------------------------------
  1. Change the links in SITE_LINKS to your real profiles.
  2. Add artwork files to the assets folder.
  3. Copy a project example and change its title, category,
     description and image filename.
  4. Copy a review example and replace it with real feedback.
  No other files need editing for normal updates.
*/

// ===== 1. YOUR LINKS — REPLACE THE URLS BELOW =====
const SITE_LINKS = {
  discord: "https://discord.gg/kbpuqb2ZAn",       // Replace with your Discord server invite
  youtube: "https://www.youtube.com/@lolduckyYT",   // Replace with your YouTube channel
  twitch: "https://www.twitch.tv/lolduckyyt",      // Replace with your Twitch channel (or leave as is)
  instagram: "https://www.instagram.com/lolduckyyt"// Replace with your Instagram profile
};

// ===== 2. YOUR ARTWORK — ADD IMAGES TO /assets =====
// Example: image: "Assets/my-character-art.png"
// Supported: .jpg, .jpeg, .png, .webp, .gif
// Categories: illustration, minecraft, branding, thumbnails
const PROJECTS = [
  { title: "Character illustration", category: "illustration", type: "Illustration", image: "Assets/ty.jpg", description: "A full body Roblox Avatar Commission." },
  { title: "Minecraft creator artwork", category: "minecraft", type: "Minecraft", image: "Assets/itzrealme-2.png", description: "Replace with a short project description." },
  { title: "Brand identity", category: "branding", type: "Branding", image: "Assets/ADD-ARTWORK-03.png", description: "Replace with a short project description." },
  { title: "YouTube thumbnail", category: "thumbnails", type: "Thumbnail", image: "Assets/AsherLegendsyt.jpg", description: "Custom Thumbnail art commission." },
  { title: "Character portrait", category: "illustration", type: "Illustration", image: "Assets/Aeithyfanart-1.png", description: "Get specialized art for your character like this." },
  { title: "Community graphics", category: "branding", type: "Branding", image: "Assets/ADD-ARTWORK-06.png", description: "Lol i ran out of ideas" }
];

// ===== 3. CLIENT REVIEWS — COPY ONE ENTRY TO ADD ANOTHER =====
// Only publish genuine reviews you have permission to share.
const REVIEWS = [
  // EXAMPLE — replace the text below with a real review:
  // { quote: "Paste the client's exact feedback here.", name: "Client name", detail: "Thumbnail commission" },
];

// Apply your links. Keep the # placeholder if you don't use a platform.
function setLink(id, url) {
  const element = document.getElementById(id);
  if (!element) return;
  if (url && url !== "#") element.href = url;
  else element.hidden = true;
}
setLink("discordLink", SITE_LINKS.discord);
setLink("youtubeLink", SITE_LINKS.youtube);
setLink("twitchLink", SITE_LINKS.twitch);
setLink("instagramLink", SITE_LINKS.instagram);

const grid = document.getElementById("workGrid");
const reviewsGrid = document.getElementById("reviewsGrid");
let visibleProjects = [...PROJECTS];
let currentIndex = 0;
let zoom = 1;

function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

function renderProjects(items) {
  visibleProjects = items;
  if (!items.length) {
    grid.innerHTML = '<p class="empty-state">No projects in this category yet. Add one in the PROJECTS section of script.js.</p>';
    return;
  }
  grid.innerHTML = items.map((project, index) => {
    const title = safeText(project.title);
    const description = safeText(project.description);
    const image = safeText(project.image);
    return `<button class="work-card reveal visible" type="button" data-index="${index}" aria-label="View ${title}">
      <span class="work-image">${image && !image.includes("ADD-ARTWORK-") ? `<img src="${image}" alt="${title}" loading="eager" onload="this.hidden=false;this.nextElementSibling.hidden=true" onerror="this.hidden=true;this.nextElementSibling.hidden=false">` : ""}<span class="work-placeholder" ${image && !image.includes("ADD-ARTWORK-") ? "hidden" : ""}><span>YOUR ARTWORK<br>GOES HERE</span><small>ADD IMAGE IN /assets</small></span></span>
      <span class="work-meta"><span><strong>${title}</strong><small>${description}</small></span><b>↗</b></span>
    </button>`;
  }).join("");
  grid.querySelectorAll(".work-card").forEach(card => card.addEventListener("click", () => openLightbox(Number(card.dataset.index))));
}

function renderReviews() {
  if (!REVIEWS.length) {
    reviewsGrid.innerHTML = '<div class="review-empty"><span class="review-mark">“</span><p>Your client feedback will appear here.</p><small>To add a review, open script.js and copy the example inside the REVIEWS section.</small></div>';
    return;
  }
  reviewsGrid.innerHTML = REVIEWS.map(review => `<article class="review-card reveal"><div><div class="stars" aria-label="5 out of 5 stars">★★★★★</div><p class="review-quote">“${safeText(review.quote)}”</p></div><div class="review-author">${safeText(review.name)} <span>· ${safeText(review.detail)}</span></div></article>`).join("");
}

renderProjects(PROJECTS);
renderReviews();

document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  const category = button.dataset.filter;
  renderProjects(category === "all" ? PROJECTS : PROJECTS.filter(project => project.category === category));
}));

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxPlaceholder = document.getElementById("lightboxPlaceholder");
const lightboxStage = document.querySelector(".lightbox-stage");
function showProject() {
  const project = visibleProjects[currentIndex];
  if (!project) return;
  document.getElementById("lightboxTitle").textContent = `${project.title} — ${project.type}`;
  zoom = 1;
  lightboxImage.style.transform = "scale(1)";
  lightboxStage.classList.remove("zoomed");
  const hasImage = project.image && !project.image.includes("ADD-ARTWORK-");
  lightboxImage.hidden = !hasImage;
  lightboxPlaceholder.hidden = hasImage;
  lightboxPlaceholder.textContent = hasImage ? "" : "Add your artwork file in the assets folder.";
  if (hasImage) { lightboxImage.src = project.image; lightboxImage.alt = project.title; }
}
function openLightbox(index) {
  currentIndex = index;
  showProject();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("viewer-open");
  document.querySelector(".lightbox-close").focus();
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("viewer-open");
}
function moveLightbox(step) {
  if (!visibleProjects.length) return;
  currentIndex = (currentIndex + step + visibleProjects.length) % visibleProjects.length;
  showProject();
}
document.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
document.querySelector(".lightbox-prev").addEventListener("click", () => moveLightbox(-1));
document.querySelector(".lightbox-next").addEventListener("click", () => moveLightbox(1));
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowRight") moveLightbox(1);
  if (event.key === "ArrowLeft") moveLightbox(-1);
});
lightboxStage.addEventListener("click", () => {
  if (lightboxImage.hidden) return;
  zoom = zoom === 1 ? 2 : 1;
  lightboxImage.style.transform = `scale(${zoom})`;
  lightboxStage.classList.toggle("zoomed", zoom > 1);
});
lightboxStage.addEventListener("wheel", event => {
  if (lightboxImage.hidden) return;
  event.preventDefault();
  zoom = Math.max(1, Math.min(3, zoom + (event.deltaY < 0 ? 0.2 : -0.2)));
  lightboxImage.style.transform = `scale(${zoom})`;
  lightboxStage.classList.toggle("zoomed", zoom > 1);
}, { passive: false });

// Progressive enhancement: content is visible by default. Animation only starts
// after the observer is ready, so a script error cannot hide the whole website.
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("visible"); revealObserver.unobserve(entry.target); }
  }), { threshold: 0.08 });
  document.documentElement.classList.add("js-reveal");
  document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));
}

document.getElementById("year").textContent = new Date().getFullYear();
const menuButton = document.querySelector(".menu-toggle");
menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  document.body.classList.toggle("nav-open", !isOpen);
});
document.querySelectorAll(".desktop-nav a").forEach(link => link.addEventListener("click", () => {
  menuButton.setAttribute("aria-expanded", "false");
  document.body.classList.remove("nav-open");
}));
