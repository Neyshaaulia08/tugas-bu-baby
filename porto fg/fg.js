// NAVBAR SCROLL EFFECT
window.addEventListener("scroll", () => {
    const nav = document.getElementById("navbar");
    if (window.scrollY > 70) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
});

// SMOOTH SCROLL
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// LIGHTBOX
function openLightbox(src) {
    document.getElementById("lightbox-img").src = src;
    document.getElementById("lightbox").style.display = "flex";
}
function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

// TESTIMONIAL SLIDER
let slide = 0;
const items = document.querySelectorAll(".testimonial");
function showTestimonial() {
    items.forEach((t) => t.classList.remove("active"));
    items[slide].classList.add("active");
}
function nextTestimonial() {
    slide = (slide + 1) % items.length;
    showTestimonial();
}
function prevTestimonial() {
    slide = (slide - 1 + items.length) % items.length;
    showTestimonial();
}
setInterval(nextTestimonial, 4000);

// REVEAL ON SCROLL
const revealElements = document.querySelectorAll(".reveal");
window.addEventListener("scroll", () => {
    revealElements.forEach((el) => {
        const rect = el.getBoundingClientRect().top;
        if (rect < window.innerHeight - 100) el.classList.add("active");
    });
});

// RIPPLE BUTTON EFFECT
document.querySelectorAll(".ripple").forEach(button => {
    button.addEventListener("click", function (e) {
        let x = e.clientX - e.target.offsetLeft;
        let y = e.clientY - e.target.offsetTop;
        this.style.setProperty("--x", x + "px");
        this.style.setProperty("--y", y + "px");
    });
});

// FORM VALIDATION
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    document.getElementById("formMessage").textContent =
        "Pesan berhasil terkirim!";
});
