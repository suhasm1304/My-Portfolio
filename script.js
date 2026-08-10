const menuBtn = document.getElementById("menuBtn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});


// Close mobile menu after clicking a link

const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});


// =========================
// CURRENT YEAR
// =========================

document.getElementById("year").textContent =
    new Date().getFullYear();


// =========================
// SCROLL ANIMATION
// =========================

const elements = document.querySelectorAll(
    ".section, .hero-content, .hero-image"
);

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                // Show animation
                entry.target.classList.add("show");

            } else {

                // Reset animation when leaving screen
                entry.target.classList.remove("show");

            }

        });

    },
    {
        threshold: 0.15
    }
);


elements.forEach((element) => {

    observer.observe(element);

});