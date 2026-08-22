// =========================================================
// BARGAV HOUSING — FINAL JAVASCRIPT
// =========================================================


// ================= NAVBAR SCROLL =================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});


// ================= SCROLL REVEAL =================

const revealElements = document.querySelectorAll(
    ".intro-heading, .intro-text, .serve-card, .service-image, .service-content, .big-cta > div, .contact-info, .contact-form"
);

const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);


revealElements.forEach((element) => {

    element.classList.add("reveal");

    revealObserver.observe(element);

});


// ================= SMOOTH NAVIGATION =================

document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") {
            return;
        }

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            const navbarHeight = navbar.offsetHeight;

            const targetPosition =
                target.getBoundingClientRect().top +
                window.scrollY -
                navbarHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: "smooth"
            });

        }

    });

});


// ================= CONTACT FORM =================

const contactForm = document.querySelector(".contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name =
            contactForm.querySelector('input[type="text"]').value.trim();

        const phone =
            contactForm.querySelector('input[type="tel"]').value.trim();

        const email =
            contactForm.querySelector('input[type="email"]').value.trim();

        const service =
            contactForm.querySelector("select").value;

        const message =
            contactForm.querySelector("textarea").value.trim();


        if (!name || !phone || !service) {

            alert(
                "Please enter your name, phone number and select a service."
            );

            return;
        }


        const whatsappMessage =
            `Hello Bargav Housing,%0A%0A` +
            `Name: ${name}%0A` +
            `Phone: ${phone}%0A` +
            `Email: ${email || "Not provided"}%0A` +
            `Service: ${service}%0A` +
            `Requirement: ${message || "Not provided"}`;


        const whatsappNumber = "919499935300";

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;


        window.open(whatsappURL, "_blank");

    });

}


// ================= CURRENT YEAR =================

const footerYear = document.querySelector(".footer-bottom p");

if (footerYear) {

    footerYear.innerHTML =
        `© ${new Date().getFullYear()} Bargav Housing LLP. All Rights Reserved.`;

}


// ================= BUTTON CLICK EFFECT =================

document.querySelectorAll(
    ".primary-btn, .outline-btn, .dark-btn, .nav-cta"
).forEach((button) => {

    button.addEventListener("click", () => {

        button.style.transform = "scale(0.97)";

        setTimeout(() => {

            button.style.transform = "";

        }, 150);

    });

});
// ================= MOBILE MENU =================

const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
const mobileNav = document.querySelector(".navbar nav");

if (mobileMenuBtn && mobileNav) {

    mobileMenuBtn.addEventListener("click", () => {
        mobileNav.classList.toggle("mobile-open");
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            mobileNav.classList.remove("mobile-open");
        });
    });

}