const savedTheme = localStorage.getItem("theme");
const heroTitle = document.getElementById("hero-title");
const textToType = "Привет, я Emerald_NS";
const revealElements = document.querySelectorAll(".reveal");
const burgerBtn = document.getElementById("burger-btn");
const mobileMenu = document.getElementById("mobile-menu");
const menuLinks = document.querySelectorAll(".menu a");
const themeToggle = document.getElementById("theme-toggle");
const sendWishBtn = document.getElementById("send-wish-btn");
const wishName = document.getElementById("wish-name");
const wishText = document.getElementById("wish-text");
const wishesList = document.getElementById("wishes-list");
const particleContainer = document.getElementById("snow-container");
const logo = document.querySelector(".logo");
let clickCount = 0;
let clickTimer;
let currentParticles = ["❄️", "❅", "❆", "•"];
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
    burgerBtn.classList.toggle("active");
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

    if (month === 12 && day === 8) {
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

function createParticle() {
    if (!particleContainer) return;

    const particle = document.createElement("div");
    particle.classList.add("snowflake");
    particle.innerText = currentParticles[Math.floor(Math.random() * currentParticles.length)];
    
    if (document.body.classList.contains("light")) {
        particle.style.color = "#7b2cbf";
    } else {
        particle.style.color = "#ffffff";
    }

    particle.style.left = Math.random() * 100 + "vw";
    particle.style.fontSize = (Math.random() * 15 + 10) + "px";
    particle.style.animationDuration = (Math.random() * 5 + 5) + "s";
    particle.style.opacity = Math.random() * 0.5 + 0.5;

    particleContainer.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 10000);
}

setInterval(createParticle, 300);

document.addEventListener("DOMContentLoaded", () => {
    const lightrope = document.createElement("ul");
    lightrope.id = "lightrope";

    Object.assign(lightrope.style, {
        position: "absolute",
        top: "0",
        left: "0",
        width: "100%",
        height: "60px",
        pointerEvents: "none",
        zIndex: "9999",
        margin: "0",
        padding: "0",
        listStyle: "none"
    });

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");

    svg.setAttribute("viewBox", "0 0 1000 60");
    svg.setAttribute("preserveAspectRatio", "none");
    svg.style.position = "absolute";
    svg.style.top = "0";
    svg.style.left = "0";
    svg.style.width = "100%";
    svg.style.height = "60px";
    svg.style.zIndex = "1";
    svg.style.pointerEvents = "none";

    const baseY = 10;
    const amplitude = 8;
    const frequency = 10;

    const getWaveY = (x) => {
        return baseY + Math.sin((x / 1000) * Math.PI * frequency) * amplitude;
    };

    const path = document.createElementNS(svgNS, "path");
    let d = `M 0 ${getWaveY(0)}`;
    for (let i = 0; i <= 1000; i += 5) {
        d += ` L ${i} ${getWaveY(i)}`;
    }

    path.setAttribute("d", d);
    path.setAttribute("stroke", "#333");
    path.setAttribute("stroke-width", "3");
    path.setAttribute("fill", "transparent");
    path.setAttribute("vector-effect", "non-scaling-stroke");
    svg.appendChild(path);
    lightrope.appendChild(svg);

    const buldColors = ["#ff4d4d", "#4dff4d", "#4d4dff", "#ffff4d", "#ff4dff"];
    const buldCount = 25;

    for (let i = 0; i < buldCount; i++) {
        const li = document.createElement("li");
        const x = (i / (buldCount - 1)) * 1000;
        const y = getWaveY(x);
        const leftPercent = (x / 1000) * 100;

        li.style.setProperty("position", "absolute", "important");
        li.style.setProperty("left", `${leftPercent}%`, "important");
        li.style.setProperty("top", `${y}px`, "important");
        li.style.setProperty("transform", "translate(-50%, -50%)", "important");
        li.style.setProperty("margin", "0", "important");
        li.style.setProperty("padding", "0", "important");
        li.style.setProperty("list-style", "none", "important");

        const buld = document.createElement("div");
        const randomColor = buldColors[Math.floor(Math.random() * buldColors.length)];

        buld.style.backgroundColor = randomColor;
        buld.style.color = randomColor;
        buld.style.animationDelay = (i * 0.1) + "s";
        buld.style.position = "relative";
        buld.style.top = "6px";

        li.appendChild(buld);
        lightrope.appendChild(li);
    }

    document.body.prepend(lightrope);
    console.log("гирлянда работает");
});

function applyHolidayTheme() {
    const today = new Date();
    const month = today.getMonth() + 1; /*today.getMonth() + 1*/
    const day = today.getDate(); /*today.getDate()*/
    const currentDate = String(month).padStart(2, '0') + "-" + String(day).padStart(2, '0');
    console.log("Сегодняшняя дата в скрипте:", currentDate);
    const holidayPeriods = [
        {
            name: "Новый год",
            start: "12-01",
            end: "01-12",
            themeClass: "theme-newyear",
            particles: ["❄️", "✨", "🎉", "🎁"]
        },
        {
            name: "День Святого Валентина",
            start: "02-10",
            end: "02-15",
            themeClass: "theme-valentine",
            particles: ["❤️", "💖", "💘", "🌹"]
        },
        {
            name: "Хэллоуин",
            start: "10-25",
            end: "11-01",
            themeClass: "theme-halloween",
            particles: ["🎃", "🦇", "👻", "🕷️"]
        }
    ];

    function isDateInRange(date, start, end) {
        if (start <= end) return date >= start && date <= end;
        return date >= start || date <= end;
    }

    const activeHoliday = holidayPeriods.find(holiday =>
        isDateInRange(currentDate, holiday.start, holiday.end)
    );
    document.body.classList.remove("theme-newyear", "theme-valentine", "theme-halloween", "is-winter");
    const lightrope = document.getElementById("lightrope");
    if (lightrope) lightrope.style.display = "none";

    if (activeHoliday) {
        document.body.classList.add(activeHoliday.themeClass);
        currentParticles = activeHoliday.particles;
        console.log(`Активен праздник: ${activeHoliday.name}`);
        
        if (activeHoliday.name === "Новый год" && lightrope) {
            lightrope.style.display = "flex";
            document.body.classList.add("is-winter");
        }
    } else {
        if (month >= 3 && month <= 5) {
            currentParticles = ["🌸", "🌺", "🌷", "🍃"];
            console.log("Весна: Летят лепестки сакуры");
        } else if (month >= 6 && month <= 8) {
            currentParticles = ["💧", "☀️", "🌿", "🦋"];
            console.log("Лето: Летний дождь и бабочки");
        } else if (month >= 9 && month <= 11) {
            currentParticles = ["🍁", "🍂", "🍃", "🌧️"];
            console.log("Осень: Листопад");
        } else {
            currentParticles = ["❄️", "❅", "❆", "•"];
            console.log("Зима: Снегопад");
            
            if (lightrope) {
                lightrope.style.display = "flex";
                document.body.classList.add("is-winter");
            }
        }
    }
}

document.addEventListener("DOMContentLoaded", () => {
    applyHolidayTheme();
})

function loadWishes() {
    if (!window.firebaseDB) {
        console.log("Firebase еще не загрузился!");
        return;
    }

    const wishesRef = window.firebaseDB.ref(window.firebaseDB.database, 'wishes');
    wishesList.innerHTML = '';

    window.firebaseDB.onValue(wishesRef, (snapshot) => {
        wishesList.innerHTML = '';
        const data = snapshot.val();
        if (data) {
            Object.keys(data).forEach((key) => {
                createWishCard(data[key].name, data[key].text, key);
            });
        }
    });
}

function createWishCard(name, text, key) {
    const card = document.createElement("div");
    card.classList.add("wish-card");
    card.innerHTML = `
        <button class="delete-wish" data-id="${key}">✕</button>
        <h4>${name}</h4>
        <p>${text}</p>
    `;
    wishesList.appendChild(card);
}

if (wishesList) {
    wishesList.addEventListener("click", (e) => {
        if (e.target.classList.contains("delete-wish")) {
            const wishId = e.target.getAttribute("data-id");

            if (window.firebaseDB && wishId) {
                const wishRef = window.firebaseDB.ref(window.firebaseDB.database, `wishes/${wishId}`);

                window.firebaseDB.remove(wishRef);
            }
        }
    });
}

if (sendWishBtn && wishName && wishText) {
    sendWishBtn.addEventListener("click", () => {
        const nameValue = wishName.value.trim();
        const textValue = wishText.value.trim();

        if (nameValue === "" || textValue === "") return;

        if (window.firebaseDB) {
            const wishesRef = window.firebaseDB.ref(window.firebaseDB.database, `wishes`);
            window.firebaseDB.push(wishesRef, {
                name: nameValue,
                text: textValue
            });
        } else {
            alert("База данных еще загружается, подожди секунду!");
        }

        wishName.value = "";
        wishText.value = "";
    });
}

if (logo) {
    logo.addEventListener("click", () => {
        clickCount++;

        if (clickCount === 5) {
            if (document.body.classList.contains("admin-mode")) {
                document.body.classList.remove("admin-mode");
                alert("🔒 Режим администратора ВЫКЛЮЧЕН.")
            } else {
                const password = prompt("Введите пароль администратора:");
                if (password === "EmeraldAdmin2025") {
                    document.body.classList.add("admin-mode");
                    alert("🔓 Режим администратора ВКЛЮЧЕН.")
                } else if (password !== null) {
                    alert("❌ Неверный пароль! ищь чё захотел :3");
                }
            }
            clickCount = 0;
        }

        clearTimeout(clickTimer);
        clickTimer = setTimeout(() => { clickCount = 0; }, 1500);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    if (wishesList) loadWishes();
})
