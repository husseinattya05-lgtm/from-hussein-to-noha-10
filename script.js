const text = document.getElementById("text");
const video = document.getElementById("video");
const heart = document.getElementById("heart");

const name = "NOHA";

function randomText(length = 40) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result;
}

function glitchText(duration = 2000) {
  text.classList.add("glitch");

  const interval = setInterval(() => {
    text.innerText = randomText(40);
  }, 50);

  setTimeout(() => {
    clearInterval(interval);
    text.classList.remove("glitch");
  }, duration);
}

function typeText(content, speed = 50) {
  let i = 0;
  text.innerText = "";

  const interval = setInterval(() => {
    text.innerText += content[i];
    i++;
    if (i >= content.length) clearInterval(interval);
  }, speed);
}

function showVideo() {
  heart.pause();
  video.style.opacity = 1;
  video.play().catch(() => {});
}

// السيناريو الأسرع 😏
function startSequence() {

  // preload الفيديو
  video.load();

  // heartbeat
  heart.volume = 0.4;
  heart.play();

  glitchText(2000);

  setTimeout(() => {
    glitchText(1500);
  }, 2500);

  setTimeout(() => {
    typeText("searching database...");
  }, 4000);

  setTimeout(() => {
    typeText("target found: " + name);
  }, 5500);

  setTimeout(() => {
    typeText("you were not supposed to see this...");
  }, 7500);

  // الفيديو يظهر أسرع 🔥
  setTimeout(showVideo, 9500);

  // fallback لو حصل تأخير
  setTimeout(showVideo, 12000);
}

// لازم click عشان الصوت
document.body.addEventListener("click", startSequence, { once: true });