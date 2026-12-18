const themeButton = document.getElementById("themeToggle");
const menuButton = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const contactForm = document.getElementById("contactForm");
const backToTopButton = document.getElementById("backToTop");
const formError = document.getElementById("formError");
const formSuccess = document.getElementById("formSuccess");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeButton.textContent = "☀️";
    themeButton.setAttribute("aria-label", "Switch to light mode");
}

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    const darkMode = document.body.classList.contains("dark-mode");

    themeButton.textContent = darkMode ? "☀️" : "🌙";
    themeButton.setAttribute(
        "aria-label",
        darkMode ? "Switch to light mode" : "Switch to dark mode"
    );

    localStorage.setItem("theme", darkMode ? "dark" : "light");
});

menuButton.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );
});

document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
    });
});

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    formError.textContent = "";
    formSuccess.textContent = "";

    if (name.value.trim() === "") {
        formError.textContent = "Please enter your name.";
        name.focus();
        return;
    }

    if (email.value.trim() === "") {
        formError.textContent = "Please enter your email address.";
        email.focus();
        return;
    }

    if (!email.checkValidity()) {
        formError.textContent = "Please enter a valid email address.";
        email.focus();
        return;
    }

    if (message.value.trim() === "") {
        formError.textContent = "Please enter your message.";
        message.focus();
        return;
    }

    formSuccess.textContent =
        "Your message was submitted successfully.";

    contactForm.reset();
});

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTopButton.classList.add("show");
    } else {
        backToTopButton.classList.remove("show");
    }
});

backToTopButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});