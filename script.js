const savedTheme = localStorage.getItem("theme");
const heroTitle = document.getElementById("hero-title");
const textToType = "Привет, я Emerald_NS";
const revealElements = document.querySelectorAll(".reveal");
const burgerBtn = document.getElementById("burger-btn");
const mobileMenu = document.getElementById("mobile-menu");
const menuLinks = document.querySelectorAll(".menu a");
const themeToggle = document.getElementById("theme-toggle");
const snowContainer = document.getElementById("snow-container");
const snowSymbols = ["❄️", "❅", "❆", "•"];
let charIndex = 0;

if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
    themeToggle.checked = true;
}

themeToggle.addEventListener("change", function() {
    if (this.checked) {
        document.body.classList.add("light");
        localStorage.setItem("theme", "light");
    } else {
        document.body.classList.remove("light");
        localStorage.setItem("theme", "dark");
    }
});

function typeEffect() {
    if (charIndex < textToType.length) {
        heroTitle.textContent += textToType.charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 100);
    }
};

document.addEventListener("DOMContentLoaded", () => {
    setTimeout(typeEffect, 500)
});

document.addEventListener("DOMContentLoaded", () => {
    const reveals = document.querySelectorAll(".reveal");

    function checkReveal() {

        const windowHeight = window.innerHeight;

        const elementVisible = 100;

        reveals.forEach(reveal => {

            const elementTop = reveal.getBoundingClientRect().top;

            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add("active");
            } else {

            }
        });
    }

    window.addEventListener("scroll", checkReveal);
    
    checkReveal();
});

burgerBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
});

menuLinks.forEach(link => {
    link.addEventListener("click", () => {
        mobileMenu.classList.remove("active");
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const today = new Date();
    const month = today.getMonth() + 1; /* today.getMonth() + 1*/
    const day = today.getDate(); /*today.getDate()*/
    const modal = document.getElementById("birthday-modal");
    const modalText = document.getElementById("modal-text");
    const modalTextP = document.getElementById("modal-text-p");
    const closeBtn = document.getElementById("close-modal");

    if (month === 12 && day === 4) {
        modalText.innerText = "🎉 Сегодня День Рождения у kozu! 🎂";
        modalTextP.innerText = "Пусть у тебя в этом году будет лишь отличное настроение на новый год и свой же день рождения, а желаю тебе сдать все пробники и сами экзамены только 5)))";
        modal.style.display = "flex";
        startFireworks();
    } else if (month === 12 && day === 8) {
        modalText.innerText = "🎉 С Днём Рождения, Emerald_NS! 🎂";
        modalTextP.innerText = "Пусть этот год принесет только крутые моменты и код без багов!"
        modal.style.display = "flex";
        startFireworks();
    }

    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            modal.style.display = "none";
        });
    }

    function startFireworks() {
        const duration = 5000;
        const end = Date.now() + duration;
        (function frame() {
            confetti({
                particleCount: 5, angle: 60, spread: 60,
                origin: { x: 0, y: 0.8},
                colors: ['#00ff88', '#7b2cbf', '#ffffff']
            });
            confetti({
                particleCount: 5, angle: 120, spread: 60,
                origin: {x: 1, y: 0.8},
                colors: ['#00ff88', '#7b2cbf', '#ffffff']
            });
            if (Date.now() < end) requestAnimationFrame(frame);
        }());
    }
});

function createSnowflake() {
    if (!snowContainer) return;

    const snowflake = document.createElement("div");
    snowflake.classList.add("snowflake");
    snowflake.innerText = snowSymbols[Math.floor(Math.random() * snowSymbols.length)];
    
    if (document.body.classList.contains("light")) {
        snowflake.style.color = "#7b2cbf";
    } else {
        snowflake.style.color = "#ffffff";
    }

    snowflake.style.left = Math.random() * 100 + "vw";
    snowflake.style.fontSize = (Math.random() * 15 + 10) + "px";
    snowflake.style.animationDuration = (Math.random() * 5 + 5) + "s";
    snowflake.style.opacity = Math.random() * 0.5 + 0.5;

    snowContainer.appendChild(snowflake);

    setTimeout(() => {
        snowflake.remove();
    }, 10000);
}

setInterval(createSnowflake, 300);

document.addEventListener("DOMContentLoaded", () => {
    const lightrope = document.createElement("ul");
    lightrope.id = "lightrope";
    document.body.prepend(lightrope);

    const bulbColors = ["#ff4d4d", "#4dff4d", "#4d4dff", "#ffff4d", "#ff4dff"];
    const bulbCount = 20;

    for (let i = 0; i < bulbCount; i++) {
        const li = document.createElement("li");
        const bulb = document.createElement("div");
        
        const randomColor = bulbColors[Math.floor(Math.random() * bulbColors.length)];
        bulb.style.backgroundColor = randomColor;
        bulb.style.color = randomColor;
        
        bulb.style.animationDelay = (i * 0.15) + "s";
        
        li.appendChild(bulb);
        lightrope.appendChild(li);
    }
});