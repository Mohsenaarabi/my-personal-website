const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

const sections = document.querySelectorAll(
    ".about, .skills, .contact"
);

sections.forEach((section) => {
    observer.observe(section);
});
const backToTop = document.querySelector(".back-to-top");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTop.classList.add("visible");
    } else {
        backToTop.classList.remove("visible");
    }
});
const navLinks = document.querySelectorAll("nav a");

const pageSections = document.querySelectorAll(
    "#home, #about, #contact"
);

function updateActiveLink() {
    let currentSection = "home";

    pageSections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 150) {
            currentSection = section.id;
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveLink);

updateActiveLink();