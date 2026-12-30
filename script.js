
// ==============================
// НОВОГОДНИЙ СНЕГ
// ==============================

const snow = document.getElementById("snow");

function createSnowflake() {

    const flake = document.createElement("span");

    flake.className = "snowflake";
    flake.textContent = Math.random() > 0.5 ? "❄" : "✧";

    flake.style.left = Math.random() * 100 + "vw";

    flake.style.fontSize =
        (Math.random() * 12 + 8) + "px";

    flake.style.animationDuration =
        (Math.random() * 6 + 5) + "s";

    snow.appendChild(flake);

    setTimeout(() => {
        flake.remove();
    }, 11000);
}

setInterval(createSnowflake, 300);


// ==============================
// ФОНОВАЯ МУЗЫКА
// ==============================

const music = document.getElementById("backgroundMusic");

// Музыка запускается после нажатия Play.
// Повторяется автоматически благодаря loop.

// При переходе между разделами сайта
// музыка продолжит играть, пока документ
// не будет перезагружен или закрыт.



// =====================================
// ПЕРЕХОД МЕЖДУ ГЛАВНОЙ И ВТОРОЙ СТРАНИЦЕЙ
// =====================================

const homePage = document.getElementById("homePage");
const letterPage = document.getElementById("letterPage");

const nextButton = document.getElementById("nextButton");
const backButton = document.getElementById("backButton");
const letterNextButton = document.getElementById("letterNextButton");

const envelopeWrapper = document.getElementById("envelopeWrapper");

const envelopeInstruction =
    document.getElementById("envelopeInstruction");

const envelopeHint =
    document.getElementById("envelopeHint");


// =====================================
// ПЕРЕХОД НА ВТОРУЮ СТРАНИЦУ
// =====================================

nextButton.addEventListener("click", (event) => {

    event.preventDefault();

    homePage.hidden = true;
    letterPage.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// =====================================
// ОТКРЫТИЕ КОНВЕРТА
// =====================================

let envelopeStage = 0;

envelopeWrapper.addEventListener("click", () => {

    // ПЕРВОЕ НАЖАТИЕ
    if (envelopeStage === 0) {

        envelopeStage = 1;

        envelopeWrapper.classList.add("half-open");

        envelopeInstruction.textContent =
            "А теперь посмотрите, что внутри... ♡";

        envelopeHint.textContent =
            "Нажмите ещё раз, чтобы прочитать письмо";

    }

    // ВТОРОЕ НАЖАТИЕ
    else if (envelopeStage === 1) {

        envelopeStage = 2;

        envelopeWrapper.classList.add("full-open");

        envelopeInstruction.textContent =
            "С любовью для вас ♡";

        envelopeHint.style.opacity = "0";

        // Перемещаем страницу наверх,
        // чтобы было видно открытое письмо.

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

});


// =====================================
// КНОПКА НАЗАД
// =====================================

backButton.addEventListener("click", () => {

    letterPage.hidden = true;
    homePage.hidden = false;

    // Возвращаем конверт в исходное состояние.

    envelopeStage = 0;

    envelopeWrapper.classList.remove(
        "half-open",
        "full-open"
    );

    envelopeInstruction.textContent =
        "Нажмите на конвертик ♡";

    envelopeHint.textContent =
        "Внутри вас кое-что ждёт...";

    envelopeHint.style.opacity = "1";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});



/* =====================================
   ПЕРЕХОД НА ФОТОСТРАНИЦУ
===================================== */

const photosPage = document.getElementById("photosPage");

const photosBackButton =
    document.getElementById("photosBackButton");

const photosNextButton =
    document.getElementById("photosNextButton");

const photoEffects =
    document.getElementById("photoEffects");


/* КНОПКА ВПЕРЁД СО ВТОРОЙ СТРАНИЦЫ */

letterNextButton.addEventListener("click", () => {

    letterPage.hidden = true;
    photosPage.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* КНОПКА НАЗАД */

photosBackButton.addEventListener("click", () => {

    photosPage.hidden = true;
    letterPage.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});





/* =====================================
   СОЗДАНИЕ ПРАЗДНИЧНЫХ ЧАСТИЦ
===================================== */

function createPhotoParticles(photo, type) {

    const rect = photo.getBoundingClientRect();

    // Начало эффекта — центр фотографии
    const startX = rect.left + rect.width / 2;
    const startY = rect.top + rect.height / 2;

    let symbols = [];
    let amount = 0;

    if (type === "snow") {
        symbols = ["❄", "❅", "❆", "✧"];
        amount = 65;
    }

    if (type === "balls") {
        symbols = ["🔴", "🟡", "🔵", "🟣", "🟢", "✨"];
        amount = 40;
    }

    if (type === "confetti") {
        symbols = ["🎉", "🎊", "✨", "⭐", "🎀"];
        amount = 45;
    }

    if (type === "fireworks") {
        symbols = ["🎆", "✨", "🌟", "💫", "⭐"];
        amount = 35;
    }

    for (let i = 0; i < amount; i++) {

        const particle = document.createElement("span");

        particle.className = "photo-particle";

        particle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        particle.style.left = startX + "px";
        particle.style.top = startY + "px";

        const angle = Math.random() * Math.PI * 2;

        const distance =
            100 + Math.random() * 350;

        const moveX = Math.cos(angle) * distance;
        const moveY = Math.sin(angle) * distance;

        particle.style.setProperty(
            "--move-x",
            moveX + "px"
        );

        particle.style.setProperty(
            "--move-y",
            moveY + "px"
        );

        particle.style.setProperty(
            "--rotation",
            (Math.random() * 720 - 360) + "deg"
        );

        particle.style.setProperty(
            "--duration",
            (1.5 + Math.random() * 2) + "s"
        );

        particle.style.fontSize =
            (17 + Math.random() * 22) + "px";

        photoEffects.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 4000);

    }

}


/* =====================================
   ПРИ НАЖАТИИ НА ФОТО
===================================== */

const polaroids =
    document.querySelectorAll(".polaroid");

polaroids.forEach((photo) => {

    photo.addEventListener("click", () => {

        const effect = photo.dataset.effect;

        createPhotoParticles(photo, effect);

    });

});



