// ============================================
// SIMBA TOUR & TRAVEL
// Website Interactions
// ============================================


// ============================================
// REFRESH WEBSITE → RETURN TO HOME
// ============================================

const navigationEntry = performance.getEntriesByType("navigation")[0];

const pageWasRefreshed = navigationEntry
    ? navigationEntry.type === "reload"
    : performance.navigation && performance.navigation.type === 1;

const currentPage = window.location.pathname.split("/").pop();

if (pageWasRefreshed && currentPage !== "index.html" && currentPage !== "") {
    window.location.replace("index.html");
}


// ============================================
// HAMBURGER MENU
// ============================================

const menuToggle = document.getElementById("menuToggle");
const menuClose = document.getElementById("menuClose");
const navigationMenu = document.getElementById("navigationMenu");


function openMenu() {

    if (!navigationMenu) return;

    navigationMenu.classList.add("active");

    if (menuToggle) {
        menuToggle.setAttribute("aria-expanded", "true");
    }

    document.body.style.overflow = "hidden";

}


function closeMenu() {

    if (!navigationMenu) return;

    navigationMenu.classList.remove("active");

    if (menuToggle) {
        menuToggle.setAttribute("aria-expanded", "false");
    }

    document.body.style.overflow = "";

}


// Open menu
if (menuToggle) {
    menuToggle.addEventListener("click", openMenu);
}


// Close menu
if (menuClose) {
    menuClose.addEventListener("click", closeMenu);
}


// Close menu when clicking a navigation link
document.querySelectorAll(".navigation-menu a").forEach(link => {

    link.addEventListener("click", closeMenu);

});


// Close menu using Escape key
document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeMenu();
    }

});


// ============================================
// WILDLIFE BACKGROUND SLIDESHOW
// ============================================

const slides = document.querySelectorAll(".hero-slide");

const dots = document.querySelectorAll(".slide-dot");

let currentSlide = 0;

let slideshowTimer;


function showSlide(index) {

    if (!slides.length || !dots.length) return;

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    dots.forEach(dot => {
        dot.classList.remove("active");
    });

    slides[index].classList.add("active");

    dots[index].classList.add("active");

    currentSlide = index;

}


// Move to next slide
function nextSlide() {

    if (!slides.length) return;

    let next = (currentSlide + 1) % slides.length;

    showSlide(next);

}


// Start automatic slideshow
function startSlideshow() {

    clearInterval(slideshowTimer);

    if (slides.length > 0 && dots.length === slides.length) {
        slideshowTimer = setInterval(nextSlide, 6000);
    }

}


// Manual slideshow controls
dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        showSlide(index);

        startSlideshow();

    });

});


// Initialize slideshow
if (slides.length > 0 && dots.length === slides.length) {

    showSlide(0);

    startSlideshow();

}


// ============================================
// PAUSE SLIDESHOW WHEN PAGE IS NOT VISIBLE
// ============================================

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

        clearInterval(slideshowTimer);

    } else if (slides.length > 0) {

        startSlideshow();

    }

});


// ============================================
// END
// ============================================