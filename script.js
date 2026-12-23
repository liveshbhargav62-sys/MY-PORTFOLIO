/* 1. MOBILE NAVIGATION */

const menuBtn = document.getElementById("menu-btn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function() {

    navbar.classList.toggle("active");

});

// Close menu after clicking a link

document.querySelectorAll("#navbar a").forEach(function(link) {

    link.addEventListener("click", function() {
        navbar.classList.remove("active");
    });

});


/* 2. DARK AND LIGHT MODE */

const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeBtn.innerText = "🌙";
    }
    else {
        themeBtn.innerText = "☀️";
    }

});


/* 3. ANIMATED TYPING INTRODUCTION */

const typingElement = document.getElementById("typing");

const words = [
    "Aspiring Web Developer",
    "Frontend Developer",
    "Freelance Web Designer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    let currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    }
    else {
        charIndex++;
    }

    typingElement.innerText =
        currentWord.substring(0, charIndex);

    let speed = deleting ? 60 : 100;

    if (!deleting && charIndex === currentWord.length) {

        deleting = true;
        speed = 1200;

    }

    else if (deleting && charIndex === 0) {

        deleting = false;

        wordIndex++;

        if (wordIndex === words.length) {
            wordIndex = 0;
        }

    }

    setTimeout(typeEffect, speed);

}

typeEffect();


/* 4. PROJECT DETAILS */

function showProject() {

    document.getElementById("project-details").hidden = false;

}

function closeProject() {

    document.getElementById("project-details").hidden = true;

}


/* 5. CONTACT FORM */

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    const status = document.getElementById("form-status");

    if (name === "" || email === "" || message === "") {

        status.innerText = "Please fill all fields.";
        return;

    }

    const subject = encodeURIComponent(
        "Website Enquiry from " + name
    );

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\nMessage: " + message
    );

    status.innerText = "Opening your email application...";

    window.location.href =
        "mailto:liveshbhargav62@gmail.com?subject="
        + subject + "&body=" + body;

});


/* 6. BACK TO TOP BUTTON */

const topBtn = document.getElementById("top-btn");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    }
    else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
