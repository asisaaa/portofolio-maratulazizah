
// MENU RESPONSIF

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("active");

    if (navMenu.classList.contains("active")) {
        menuToggle.textContent = "✕";
    } else {
        menuToggle.textContent = "☰";
    }

});


// TUTUP MENU SETELAH LINK DIKLIK

document.querySelectorAll(".nav-menu a").forEach(function(link) {

    link.addEventListener("click", function() {

        navMenu.classList.remove("active");
        menuToggle.textContent = "☰";

    });

});


// ANIMASI SAAT SCROLL

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


// Terapkan animasi ke elemen penting

document.querySelectorAll(
    ".section-heading, .about-panel, .skills-panel, .feature-layout, .organization-card, .thankyou-panel"
).forEach(function(element) {

    element.classList.add("reveal");
    observer.observe(element);

});


// TAHUN OTOMATIS

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
