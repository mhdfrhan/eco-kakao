// ===============================
// NAVBAR MOBILE TOGGLE
// ===============================

const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const mobileNav = document.getElementById("mobileNav");
const navOverlay = document.getElementById("navOverlay");

function toggleMenu() {
  if (!mobileNav) return;
  mobileNav.classList.toggle("active");
  if (navOverlay) navOverlay.classList.toggle("active");
  document.body.style.overflow = mobileNav.classList.contains("active") ? "hidden" : "";
}

if (menuBtn) menuBtn.addEventListener("click", toggleMenu);
if (closeBtn) closeBtn.addEventListener("click", toggleMenu);
if (navOverlay) navOverlay.addEventListener("click", toggleMenu);

// ===============================
// NAVBAR SCROLL — Dynamic Island
// ===============================

const navbar = document.getElementById("navbar");
const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {
  // Navbar shrinks on scroll
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // Hero banner expands to full width on scroll
  if (hero) {
    if (window.scrollY > 100) {
      hero.classList.add("expanded");
    } else {
      hero.classList.remove("expanded");
    }
  }
});

// ===============================
// SMOOTH SCROLL for anchor links
// ===============================

document.querySelectorAll(".desktop-nav a, .mobile-nav a").forEach(link => {
  link.addEventListener("click", function (e) {
    const href = this.getAttribute("href");

    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }

    // Close mobile menu
    if (mobileNav) mobileNav.classList.remove("active");
    if (navOverlay) navOverlay.classList.remove("active");
    document.body.style.overflow = "";
  });
});

// ===============================
// GALERI — Infinite Loop
// ===============================

function initGallery() {
  const track = document.getElementById("galleryTrack");
  if (!track) return;

  // Gallery image filenames — supports any extension
  // Just add new files following the pattern galeri-N.ext
  const galleryImages = [
    "img/galeri-2.PNG",
    "img/galeri-3.JPG",
    "img/galeri-4.png",
    "img/galeri-5.jpeg",
  ];

  // Create original set of images
  galleryImages.forEach(src => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = "Galeri Kegiatan";
    img.loading = "lazy";
    track.appendChild(img);
  });

  // Clone entire set for seamless looping
  galleryImages.forEach(src => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = "Galeri Kegiatan";
    img.loading = "lazy";
    track.appendChild(img);
  });
}

// ===============================
// INIT
// ===============================

document.addEventListener("DOMContentLoaded", () => {
  initGallery();
});