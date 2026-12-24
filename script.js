
/* Get HTML Elements */

const welcomePage = document.getElementById("welcomePage");
const celebrationPage = document.getElementById("celebrationPage");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const popup = document.getElementById("popup");
const popupClose = document.getElementById("popupClose");

const crackerBtn = document.getElementById("crackerBtn");

const canvas = document.getElementById("fireworksCanvas");
const ctx = canvas.getContext("2d");


/* YES Button */

yesBtn.addEventListener("click", () => {

    welcomePage.classList.add("hidden");
    celebrationPage.classList.remove("hidden");

    resizeCanvas();

    // Start automatic fireworks
    startAutomaticFireworks();

});


/* NO Button */

noBtn.addEventListener("click", () => {

    popup.classList.remove("hidden");

});


/* Close Popup */

popupClose.addEventListener("click", () => {

    popup.classList.add("hidden");

});


/* Clicking Outside Popup */

popup.addEventListener("click", (event) => {

    if (event.target === popup) {
        popup.classList.add("hidden");
    }

});


/* Fireworks Canvas Setup */

let particles = [];

let animationRunning = false;

function resizeCanvas() {

    const rect = canvas.getBoundingClientRect();

    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;

    ctx.setTransform(
        window.devicePixelRatio,
        0,
        0,
        window.devicePixelRatio,
        0,
        0
    );

}

window.addEventListener("resize", resizeCanvas);


/* Create Firework Particles */

function createFirework(x, y, count = 80) {

    const colors = [
        "#ff0040",
        "#ffcc00",
        "#00ffff",
        "#ff00ff",
        "#ffffff",
        "#00ff66",
        "#ff8800"
    ];

    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    for (let i = 0; i < count; i++) {

        const angle =
            Math.PI * 2 * Math.random();

        const speed =
            Math.random() * 5 + 1;

        particles.push({

            x: x,
            y: y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            alpha: 1,

            size: Math.random() * 3 + 1,

            color: color

        });

    }

}


/* Animate Fireworks */

function animateFireworks() {

    if (!animationRunning) return;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    ctx.clearRect(0, 0, width, height);

    for (let i = particles.length - 1; i >= 0; i--) {

        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;

        // Gravity
        p.vy += 0.04;

        // Slow down particles
        p.vx *= 0.99;
        p.vy *= 0.99;

        // Fade out
        p.alpha -= 0.012;

        ctx.globalAlpha = Math.max(p.alpha, 0);

        ctx.fillStyle = p.color;

        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;

        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

        // Remove invisible particles
        if (p.alpha <= 0) {

            particles.splice(i, 1);

        }

    }

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    requestAnimationFrame(animateFireworks);

}


/* Launch Fireworks */

function launchFirework(x, y, count = 80) {

    createFirework(x, y, count);

    if (!animationRunning) {

        animationRunning = true;

        animateFireworks();

    }

}


/* Automatic Fireworks */

function startAutomaticFireworks() {

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    // First big blast
    launchFirework(
        width / 2,
        height / 3,
        120
    );

    // More fireworks
    setTimeout(() => {

        launchFirework(
            width * 0.25,
            height * 0.35,
            90
        );

    }, 700);

    setTimeout(() => {

        launchFirework(
            width * 0.75,
            height * 0.3,
            100
        );

    }, 1400);

    setTimeout(() => {

        launchFirework(
            width * 0.5,
            height * 0.2,
            120
        );

    }, 2200);

}


/* Click the Cracker */


/* New Romantic Animation Page */

const lovePage = document.getElementById("lovePage");

const crackerScene = document.querySelector(".cracker-scene");

const lightingText = document.getElementById("lightingText");

const finalMessage = document.getElementById("finalMessage");

const backBtn = document.getElementById("backBtn");

let animationStarted = false;


/* Click Main Cracker */

crackerBtn.addEventListener("click", () => {

    // Open the new page
    celebrationPage.classList.add("hidden");

    lovePage.classList.remove("hidden");

    // Start animation
    startLoveAnimation();

});


/* Boy and Girl Light the Cracker */

function startLoveAnimation() {

    if (animationStarted) return;

    animationStarted = true;

    lightingText.classList.remove("hidden");

    finalMessage.classList.add("hidden");

    crackerScene.classList.remove("burst");

    // Step 1: Couple lights the cracker
    lightingText.textContent =
        "Taj Pa, let's light our Diwali cracker together... ❤️";

    // Step 2: Cracker starts sparkling
    setTimeout(() => {

        lightingText.textContent =
            "3... 2... 1... 💥";

        crackerScene.classList.add("burst");

    }, 2000);


    // Step 3: Big firework blast
    setTimeout(() => {

        const width = canvas.clientWidth;
        const height = canvas.clientHeight;

        launchFirework(
            width / 2,
            height / 2,
            150
        );

        launchFirework(
            width * 0.3,
            height * 0.3,
            80
        );

        launchFirework(
            width * 0.7,
            height * 0.3,
            80
        );

        lightingText.classList.add("hidden");

    }, 2800);


    // Step 4: Romantic Diwali Message
    setTimeout(() => {

        finalMessage.classList.remove("hidden");

        // More colorful fireworks
        launchFirework(
            canvas.clientWidth / 2,
            canvas.clientHeight * 0.25,
            150
        );

    }, 3500);


    // Step 5: Continue fireworks
    setTimeout(() => {

        launchFirework(
            canvas.clientWidth * 0.2,
            canvas.clientHeight * 0.4,
            100
        );

        launchFirework(
            canvas.clientWidth * 0.8,
            canvas.clientHeight * 0.4,
            100
        );

    }, 5000);

}


/* Back to Previous Celebration */

backBtn.addEventListener("click", () => {

    lovePage.classList.add("hidden");

    celebrationPage.classList.remove("hidden");

    animationStarted = false;

    crackerScene.classList.remove("burst");

    finalMessage.classList.add("hidden");

    lightingText.classList.remove("hidden");

    lightingText.textContent =
        "Lighting a cracker together...";

});

