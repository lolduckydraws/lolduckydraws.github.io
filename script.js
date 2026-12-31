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
  youtube: "https://www.youtube.com/@lolduckyYT",   // Main creator channel
  artYoutube: "https://www.youtube.com/@lolduckydraws", // Dedicated art channel
  tiktok: "https://www.tiktok.com/@lolduckydraws",
  twitch: "https://www.twitch.tv/lolduckyyt",      // Replace with your Twitch channel (or leave as is)
  instagram: "https://www.instagram.com/lolduckyyt",
  vgen: "https://vgen.co/lolduckyYT",
  terms: "https://lolduckyytcommision.carrd.co/#tos"
};

// ===== 2. YOUR ARTWORK — ALL CURRENT ASSETS ARE INCLUDED BELOW =====
// Example: image: "Assets/my-character-art.png"
// Supported: .jpg, .jpeg, .png, .webp, .gif
// Categories reflect the commissions Ducky actually offers — not the subject matter.
const PROJECTS = [
  { title: "Character illustration", category: "illustrations", type: "Illustration", image: "Assets/ty.jpg", description: "Custom character artwork." },
  { title: "Creator character artwork", category: "illustrations", type: "Illustration", image: "Assets/itzrealme-2.png", description: "Character artwork for a creator." },
  { title: "YouTube thumbnail", category: "thumbnails", type: "Thumbnail", image: "Assets/AsherLegendsyt.jpg", description: "Custom creator thumbnail artwork." },
  { title: "Character portrait", category: "illustrations", type: "Illustration", image: "Assets/Aeithyfanart-1.png", description: "A detailed character illustration." },
  { title: "Full body commission", category: "full-body", type: "Full body", image: "Assets/Full_body_Commission.jpg", description: "Full-body character commission." },
  { title: "Creator banner", category: "banners", type: "Banner", image: "Assets/nottfaded_bannerty.jpg", description: "Custom banner artwork." },
  { title: "Creator artwork", category: "illustrations", type: "Illustration", image: "Assets/Ashergoatedty.jpg", description: "Custom digital illustration." },
  { title: "Character artwork", category: "illustrations", type: "Illustration", image: "Assets/Dear_proto_ty.jpg", description: "Custom character artwork." },
  { title: "Isa’s banner", category: "banners", type: "Banner", image: "Assets/Isabannerty.jpg", description: "Custom banner artwork featuring Isa’s character." },
  { title: "Character artwork", category: "illustrations", type: "Illustration", image: "Assets/Jbathty.jpg", description: "Custom digital illustration." },
  { title: "Character artwork", category: "illustrations", type: "Illustration", image: "Assets/Mugm__card-1.jpg", description: "Custom digital illustration." },
  { title: "Character artwork", category: "illustrations", type: "Illustration", image: "Assets/acceacty.png", description: "Custom digital illustration." },
  { title: "Creator artwork", category: "illustrations", type: "Illustration", image: "Assets/asher_slime.jpg", description: "Custom creator artwork." },
  { title: "Character artwork", category: "illustrations", type: "Illustration", image: "Assets/isabxdlol2ty.jpg", description: "Custom digital illustration." },
  { title: "Creator character artwork", category: "illustrations", type: "Illustration", image: "Assets/mcpaaaaty.png", description: "Custom creator artwork." },
  { title: "Character artwork", category: "illustrations", type: "Illustration", image: "Assets/polishsantaty.jpg", description: "Custom digital illustration." },
  { title: "Character artwork", category: "illustrations", type: "Illustration", image: "Assets/rexytywithshirt-1.jpg", description: "Custom character artwork." },
  { title: "Character artwork", category: "illustrations", type: "Illustration", image: "Assets/rizenty.png", description: "Custom digital illustration." },
  { title: "Group illustration", category: "illustrations", type: "Illustration", image: "Assets/several_pplty.jpg", description: "Multi-character artwork." },
  { title: "Character artwork", category: "illustrations", type: "Illustration", image: "Assets/stealthty.jpg", description: "Custom digital illustration." },
  { title: "Character artwork", category: "illustrations", type: "Illustration", image: "Assets/uncosmoty.jpg", description: "Custom digital illustration." },
  { title: "Artwork showcase", category: "other", type: "Other", image: "Assets/7e46645fe344cbefdcd9d8a84017f92d.webp", description: "A piece from the wider portfolio." }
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
setLink("artYoutubeLink", SITE_LINKS.artYoutube);
setLink("tiktokLink", SITE_LINKS.tiktok);
setLink("twitchLink", SITE_LINKS.twitch);
setLink("instagramLink", SITE_LINKS.instagram);
setLink("vgenLink", SITE_LINKS.vgen);
setLink("termsLink", SITE_LINKS.terms);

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
      <span class="work-image">${image && !image.includes("ADD-ARTWORK-") ? `<img src="${image}" alt="${title}" loading="lazy" decoding="async">` : `<span class="work-placeholder"><span>YOUR ARTWORK<br>GOES HERE</span><small>ADD IMAGE IN /Assets</small></span>`}</span>
      <span class="work-meta"><span><strong>${title}</strong><small>${description}</small></span><b>↗</b></span>
    </button>`;
  }).join("");
  grid.querySelectorAll(".work-card").forEach(card => card.addEventListener("click", () => openLightbox(Number(card.dataset.index))));
}

function renderReviews() {
  if (!REVIEWS.length) {
    reviewsGrid.innerHTML = '<article class="review-card review-vgen-card"><div><div class="stars">★★★★★</div><p class="review-quote">A 5.0 average rating from clients on VGen.</p></div><div class="review-author">VGen <span>· 4 client reviews · 100% completion</span></div><a href="https://vgen.co/lolduckyYT" target="_blank" rel="noopener noreferrer">Read client reviews ↗</a></article>';
    return;
  }
  reviewsGrid.innerHTML = REVIEWS.map(review => `<article class="review-card reveal"><div><div class="stars" aria-label="5 out of 5 stars">★★★★★</div><p class="review-quote">“${safeText(review.quote)}”</p></div><div class="review-author">${safeText(review.name)} <span>· ${safeText(review.detail)}</span></div></article>`).join("");
}

renderProjects(PROJECTS);
renderReviews();

// Only show category filters that currently have matching artwork.
document.querySelectorAll(".filter").forEach(button => {
  const category = button.dataset.filter;
  const hasProjects = category === "all" || PROJECTS.some(project => project.category === category);
  button.hidden = !hasProjects;
  if (hasProjects) button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderProjects(category === "all" ? PROJECTS : PROJECTS.filter(project => project.category === category));
  });
});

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
  lightboxPlaceholder.style.display = hasImage ? "none" : "grid";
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

const scrollProgress = document.querySelector(".scroll-progress");
function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  if (scrollProgress) scrollProgress.style.width = progress + "%";
}
window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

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
