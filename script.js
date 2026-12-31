
document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // 1. ELEMENTS
    // =================================

    const introScreen = document.getElementById("introScreen");
    const startBtn = document.getElementById("startBtn");
    const bookContainer = document.getElementById("bookContainer");

    const pages = document.querySelectorAll(".page");

    const pageCounter = document.getElementById("pageCounter");
    const progressBar = document.getElementById("progressBar");

    const giftBtn = document.getElementById("giftBtn");
    const giftBox = document.getElementById("giftBox");
    const giftLetter = document.getElementById("giftLetter");

    const oldName = document.getElementById("oldName");
    const cutLine = document.getElementById("cutLine");
    const newName = document.getElementById("newName");
    const finalWish = document.getElementById("finalWish");

    const replayBtn = document.getElementById("replayBtn");

    const totalPages = 7;

    let currentPage = 1;
    let isTurning = false;
    let finalAnimationStarted = false;
    let finalTimers = [];


    // =================================
    // 2. INTRO OPENING
    // =================================

    startBtn.addEventListener("click", function () {

        introScreen.classList.add("hide");

        setTimeout(function () {

            introScreen.style.display = "none";

            bookContainer.classList.add("show");

            showPage(1);

        }, 900);

    });


    // =================================
    // 3. SHOW PAGE
    // =================================

    function showPage(number) {

        pages.forEach(function (page, index) {

            page.classList.remove(
                "active",
                "turning-in",
                "turning-out"
            );

            if (index + 1 === number) {
                page.classList.add("active");
            }

        });

        currentPage = number;

        updateNavigation();

    }


    // =================================
    // 4. PAGE TURNING
    // =================================

    function turnPage(direction) {

        if (isTurning) return;

        const nextNumber = currentPage + direction;

        if (nextNumber < 1 || nextNumber > totalPages) {
            return;
        }

        const oldPage = document.getElementById(
            "page" + currentPage
        );

        const newPage = document.getElementById(
            "page" + nextNumber
        );

        if (!oldPage || !newPage) return;

        isTurning = true;

        oldPage.classList.remove("active");
        oldPage.classList.add("turning-out");

        newPage.classList.remove(
            "active",
            "turning-out",
            "turning-in"
        );

        newPage.classList.add("turning-in");

        setTimeout(function () {

            oldPage.classList.remove("turning-out");

            newPage.classList.remove("turning-in");
            newPage.classList.add("active");

            currentPage = nextNumber;

            isTurning = false;

            updateNavigation();

            // FINAL PAGE ANIMATION
            if (currentPage === 7) {
                startFinalAnimation();
            }

        }, 800);

    }


    // =================================
    // 5. NEXT BUTTONS
    // =================================

    document.querySelectorAll(".next-btn").forEach(function (button) {

        button.addEventListener("click", function () {

            turnPage(1);

        });

    });


    // =================================
    // 6. PREVIOUS BUTTONS
    // =================================

    document.querySelectorAll(".prev-btn").forEach(function (button) {

        button.addEventListener("click", function () {

            turnPage(-1);

        });

    });


    // =================================
    // 7. PAGE COUNTER
    // =================================

    function updateNavigation() {

        pageCounter.textContent =
            String(currentPage).padStart(2, "0") + " / 07";

        progressBar.style.width =
            (currentPage / totalPages * 100) + "%";

    }


    // =================================
    // 8. SURPRISE REVEALS
    // =================================

    document.querySelectorAll(".surprise-btn").forEach(function (button) {

        button.addEventListener("click", function () {

            const surpriseId =
                button.getAttribute("data-surprise");

            const surprise =
                document.getElementById(surpriseId);

            if (!surprise) return;

            surprise.classList.toggle("show");

            if (surprise.classList.contains("show")) {

                button.textContent = "Surprise Revealed ❤️";

                createHearts(12);

            } else {

                button.textContent = "Reveal Your Surprise ✨";

            }

        });

    });


    // =================================
    // 9. GIFT BOX OPENING
    // =================================

    if (giftBtn && giftBox && giftLetter) {

        giftBtn.addEventListener("click", function () {

            giftBox.classList.add("open");

            giftBtn.disabled = true;

            giftBtn.textContent = "Your Gift Is Opening ❤️";

            createHearts(12);

            setTimeout(function () {

                giftLetter.classList.add("show");

                giftBtn.textContent = "A Gift From My Heart ❤️";

                giftLetter.scrollIntoView({
                    behavior: "smooth",
                    block: "nearest"
                });

                createHearts(20);

            }, 900);

        });

    }


    // =================================
    // 10. SHAYARI LINE REVEAL
    // =================================

    function revealShayari() {

        const lines = document.querySelectorAll(
            "#page6 .shayari-box p"
        );

        lines.forEach(function (line, index) {

            line.style.opacity = "0";

            line.style.transform = "translateY(15px)";

            line.style.transition =
                "opacity 0.7s ease, transform 0.7s ease";

            setTimeout(function () {

                line.style.opacity = "1";

                line.style.transform = "translateY(0)";

            }, 250 + index * 450);

        });

    }


    // =================================
    // 11. FINAL PAGE ANIMATION
    // =================================

    function startFinalAnimation() {

        if (finalAnimationStarted) return;

        finalAnimationStarted = true;

        // Reset final elements
        oldName.classList.remove("erase");

        cutLine.classList.remove("cut");

        newName.classList.remove("show");

        finalWish.classList.remove("show");

        if (replayBtn) {
            replayBtn.style.display = "none";
        }

        createHearts(12);

        // STEP 1: SHOW SATYAM DUBEY
        finalTimers.push(setTimeout(function () {

            oldName.style.opacity = "1";

        }, 500));


        // STEP 2: GOLDEN CUT LINE
        finalTimers.push(setTimeout(function () {

            cutLine.classList.add("cut");

            createSparkles(12);

        }, 2200));


        // STEP 3: ERASE OLD NAME
        finalTimers.push(setTimeout(function () {

            oldName.classList.add("erase");

        }, 3200));


        // STEP 4: REMOVE CUT LINE
        finalTimers.push(setTimeout(function () {

            cutLine.style.opacity = "0";

        }, 4200));


        // STEP 5: REVEAL DR. SATYAM DUBEY
        finalTimers.push(setTimeout(function () {

            newName.classList.add("show");

            createHearts(20);

        }, 4800));


        // STEP 6: HAPPY NEW YEAR
        finalTimers.push(setTimeout(function () {

            finalWish.classList.add("show");

            createFireworks();

            createHearts(35);

        }, 6500));


        // STEP 7: REPLAY BUTTON
        finalTimers.push(setTimeout(function () {

            if (replayBtn) {
                replayBtn.style.display = "inline-block";
            }

        }, 8000));

    }


    // =================================
    // 12. FLOATING HEARTS
    // =================================

    function createHearts(amount) {

        const symbols = [
            "❤️",
            "💗",
            "💕",
            "🌹",
            "✨"
        ];

        for (let i = 0; i < amount; i++) {

            const heart = document.createElement("span");

            heart.textContent =
                symbols[Math.floor(Math.random() * symbols.length)];

            heart.style.position = "fixed";

            heart.style.left = Math.random() * 100 + "vw";

            heart.style.bottom = "-35px";

            heart.style.fontSize =
                (15 + Math.random() * 18) + "px";

            heart.style.zIndex = "200";

            heart.style.pointerEvents = "none";

            heart.style.animation =
                "heartFloat 4s linear forwards";

            document.body.appendChild(heart);

            setTimeout(function () {

                heart.remove();

            }, 4500);

        }

    }


    // =================================
    // 13. SPARKLES
    // =================================

    function createSparkles(amount) {

        for (let i = 0; i < amount; i++) {

            const sparkle = document.createElement("span");

            sparkle.textContent = "✦";

            sparkle.style.position = "fixed";

            sparkle.style.left = Math.random() * 100 + "vw";

            sparkle.style.top = Math.random() * 100 + "vh";

            sparkle.style.color = "#ffe5a8";

            sparkle.style.fontSize = "20px";

            sparkle.style.zIndex = "300";

            sparkle.style.pointerEvents = "none";

            sparkle.style.animation =
                "sparkleFade 1.5s ease forwards";

            document.body.appendChild(sparkle);

            setTimeout(function () {

                sparkle.remove();

            }, 1600);

        }

    }


    // =================================
    // 14. FIREWORKS
    // =================================

    function createFireworks() {

        const colors = [
            "#ffd98e",
            "#ffb5b5",
            "#ffffff",
            "#e8c58f",
            "#d99ac0"
        ];

        for (let i = 0; i < 8; i++) {

            const firework = document.createElement("div");

            firework.textContent = "✦";

            firework.style.position = "fixed";

            firework.style.left = Math.random() * 90 + "vw";

            firework.style.top = Math.random() * 75 + "vh";

            firework.style.color =
                colors[Math.floor(Math.random() * colors.length)];

            firework.style.fontSize =
                (25 + Math.random() * 25) + "px";

            firework.style.zIndex = "300";

            firework.style.pointerEvents = "none";

            firework.style.animation =
                "fireworkPop 1.5s ease forwards";

            document.body.appendChild(firework);

            setTimeout(function () {

                firework.remove();

            }, 1600);

        }

        // Repeat a few bursts
        setTimeout(function () {
            createSparkles(25);
        }, 1000);

        setTimeout(function () {
            createSparkles(25);
        }, 2200);

    }


    // =================================
    // 15. BACKGROUND ANIMATIONS
    // =================================

    const dynamicStyle = document.createElement("style");

    dynamicStyle.textContent = `

        @keyframes heartFloat {

            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 1;
            }

            100% {
                transform: translateY(-110vh) rotate(360deg);
                opacity: 0;
            }

        }

        @keyframes sparkleFade {

            0% {
                transform: scale(0);
                opacity: 0;
            }

            50% {
                transform: scale(1.5);
                opacity: 1;
            }

            100% {
                transform: scale(0);
                opacity: 0;
            }

        }

        @keyframes fireworkPop {

            0% {
                transform: scale(0);
                opacity: 0;
            }

            50% {
                transform: scale(2);
                opacity: 1;
            }

            100% {
                transform: scale(0.5);
                opacity: 0;
            }

        }

    `;

    document.head.appendChild(dynamicStyle);


    // =================================
    // 16. BACKGROUND STARS
    // =================================

    function createStars() {

        const container = document.getElementById("stars");

        if (!container) return;

        for (let i = 0; i < 45; i++) {

            const star = document.createElement("span");

            star.textContent = "✦";

            star.style.position = "absolute";

            star.style.left = Math.random() * 100 + "%";

            star.style.top = Math.random() * 100 + "%";

            star.style.color = "#f4d29c";

            star.style.fontSize =
                (5 + Math.random() * 9) + "px";

            star.style.opacity = Math.random();

            container.appendChild(star);

        }

    }


    // =================================
    // 17. FALLING PETALS
    // =================================

    function createPetals() {

        const container = document.getElementById("petals");

        if (!container) return;

        for (let i = 0; i < 12; i++) {

            const petal = document.createElement("span");

            petal.textContent = "🌸";

            petal.style.position = "fixed";

            petal.style.left = Math.random() * 100 + "%";

            petal.style.top = "-30px";

            petal.style.fontSize = "15px";

            petal.style.pointerEvents = "none";

            petal.style.animation =
                "petalFall 12s linear infinite";

            petal.style.animationDelay =
                Math.random() * 10 + "s";

            container.appendChild(petal);

        }

    }


    // =================================
    // 18. PETAL ANIMATION
    // =================================

    const petalAnimation = document.createElement("style");

    petalAnimation.textContent = `

        @keyframes petalFall {

            0% {
                transform: translateY(-30px) rotate(0deg);
                opacity: 0;
            }

            15% {
                opacity: 0.7;
            }

            100% {
                transform: translateY(110vh) rotate(360deg);
                opacity: 0;
            }

        }

    `;

    document.head.appendChild(petalAnimation);


    // =================================
    // 19. REPLAY FINAL ANIMATION
    // =================================

    if (replayBtn) {

        replayBtn.addEventListener("click", function () {

            finalTimers.forEach(function (timer) {
                clearTimeout(timer);
            });

            finalTimers = [];

            finalAnimationStarted = false;

            oldName.classList.remove("erase");
            oldName.style.opacity = "1";

            cutLine.classList.remove("cut");
            cutLine.style.opacity = "";

            newName.classList.remove("show");

            finalWish.classList.remove("show");

            replayBtn.style.display = "none";

            setTimeout(function () {

                startFinalAnimation();

            }, 300);

        });

    }


    // =================================
    // 20. KEYBOARD NAVIGATION
    // =================================

    document.addEventListener("keydown", function (event) {

        if (!bookContainer.classList.contains("show")) {
            return;
        }

        if (event.key === "ArrowRight") {
            turnPage(1);
        }

        if (event.key === "ArrowLeft") {
            turnPage(-1);
        }

    });


    // =================================
    // 21. INITIALIZE WEBSITE
    // =================================

    createStars();

    createPetals();

    updateNavigation();

    console.log(
        "Brotherhood New Year 2027 Website Ready ❤️"
    );

});
