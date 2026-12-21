
const enterButton = document.getElementById("enterButton");
const opening = document.getElementById("opening");
const invitation = document.getElementById("invitation");
const musicControls = document.getElementById("music-controls");
const devotionalMusic = document.getElementById("devotionalMusic");
const romanticMusic = document.getElementById("romanticMusic");

document.getElementById("devotionalButton").addEventListener("click", async () => {
  romanticMusic.pause();
  romanticMusic.currentTime = 0;

  try {
    await devotionalMusic.play();
  } catch (error) {
    alert("Please add devotional.mp3 inside your music folder first.");
  }
});

document.getElementById("romanticButton").addEventListener("click", async () => {
  devotionalMusic.pause();
  devotionalMusic.currentTime = 0;

  try {
    await romanticMusic.play();
  } catch (error) {
    alert("Please add romantic.mp3 inside your music folder first.");
  }
});

document.getElementById("pauseButton").addEventListener("click", () => {
  devotionalMusic.pause();
  romanticMusic.pause();
});

// Open wedding invitation
enterButton.addEventListener("click", function () {
  opening.style.display = "none";
  invitation.classList.remove("hidden");
 musicControls.classList.remove("hidden");
 setTimeout(setupScratchCard, 100);

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// Wedding countdown
const weddingDate = new Date("2027-02-02T00:00:00+05:30").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const difference = weddingDate - now;

  const days = Math.max(0, Math.floor(difference / (1000 * 60 * 60 * 24)));
  const hours = Math.max(0, Math.floor((difference / (1000 * 60 * 60)) % 24));
  const minutes = Math.max(0, Math.floor((difference / (1000 * 60)) % 60));
  const seconds = Math.max(0, Math.floor((difference / 1000) % 60));

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Falling rose petals
const petalsContainer = document.getElementById("petals-container");

for (let i = 0; i < 20; i++) {
  const petal = document.createElement("div");

  petal.classList.add("petal");
  petal.textContent = "🌹";

  petal.style.left = Math.random() * 100 + "vw";
  petal.style.animationDuration = (6 + Math.random() * 8) + "s";
  petal.style.animationDelay = Math.random() * 8 + "s";
  petal.style.fontSize = (14 + Math.random() * 14) + "px";

  petalsContainer.appendChild(petal);
}


/* SCRATCH TO REVEAL WEDDING DATE */

const scratchCanvas = document.getElementById("scratchCanvas");
const ctx = scratchCanvas.getContext("2d");

let isScratching = false;

function setupScratchCard() {
  const rect = scratchCanvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;

  scratchCanvas.width = rect.width * dpr;
  scratchCanvas.height = rect.height * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const width = rect.width;
  const height = rect.height;

  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, "#f5d98b");
  gradient.addColorStop(0.5, "#c9a45d");
  gradient.addColorStop(1, "#f8e7b0");

  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "#6b421c";
  ctx.font = "20px Cinzel";
  ctx.textAlign = "center";
  ctx.fillText("SCRATCH HERE", width / 2, height / 2);

  ctx.globalCompositeOperation = "destination-out";
}

function scratch(e) {
  if (!isScratching) return;

  const rect = scratchCanvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  ctx.beginPath();
  ctx.arc(x, y, 22, 0, Math.PI * 2);
  ctx.fill();
}

scratchCanvas.addEventListener("pointerdown", (e) => {
  isScratching = true;
  scratchCanvas.setPointerCapture(e.pointerId);
  scratch(e);
});

scratchCanvas.addEventListener("pointermove", scratch);

scratchCanvas.addEventListener("pointerup", () => {
  isScratching = false;
});

scratchCanvas.addEventListener("pointercancel", () => {
  isScratching = false;
});
