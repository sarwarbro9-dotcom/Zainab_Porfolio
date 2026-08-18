const menuBtn = document.getElementById("menu-btn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

/* CARD GLOW EFFECT */

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.boxShadow = "0 0 25px #38bdf8";

    });

    card.addEventListener("mouseleave", () => {

        card.style.boxShadow = "none";

    });

});


/* TYPING EFFECT */

const typingTitle = document.getElementById("typing-title");

const text = `Hy, I'm <span>Zainab</span>`;

let index = 0;
let isDeleting = false;

function typeEffect() {

    if (!isDeleting) {

        typingTitle.innerHTML =
            text.slice(0, index) +
            '<span class="cursor"></span>';

        index++;

        if (index > text.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typingTitle.innerHTML =
            text.slice(0, index) +
            '<span class="cursor"></span>';

        index--;

        if (index < 0) {

            isDeleting = false;

        }

    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);

}

typeEffect();