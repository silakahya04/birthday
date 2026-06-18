const correctPassword = "20/08"; 
// Şifreyi buradan değiştir: örn. "1207", "gulumse", "askim" gibi.

function checkPassword() {
  const input = document.getElementById("passwordInput").value;
  const wrongText = document.getElementById("wrongText");

  if (input === correctPassword) {
    document.getElementById("passwordScreen").classList.remove("active");
    document.getElementById("envelopeScreen").classList.add("active");
  } else {
    wrongText.textContent = "Yanlış şifre 😌 bir daha dene";
  }
}

function openEnvelope() {
  const envelope = document.querySelector(".envelope");
  envelope.classList.add("open");

  setTimeout(() => {
    document.getElementById("envelopeScreen").classList.remove("active");
    document.getElementById("mainSite").classList.add("active");
  }, 1600);
}

function playMusic() {
  const music = document.getElementById("bgMusic");
  music.play();
}

function confettiRain() {
  for (let i = 0; i < 90; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");

    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.animationDelay = Math.random() * 1.5 + "s";
    confetti.style.background = randomColor();

    document.body.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, 4500);
  }
}

function randomColor() {
  const colors = ["#ff6f9f", "#ffd166", "#9b5de5", "#00bbf9", "#80ed99", "#f15bb5"];
  return colors[Math.floor(Math.random() * colors.length)];
}
let currentBookPage = 0;

function showBookPage(index) {
  const pages = document.querySelectorAll(".book-page");

  pages.forEach(page => {
    page.classList.remove("active");
  });

  if (index < 0) {
    currentBookPage = pages.length - 1;
  } else if (index >= pages.length) {
    currentBookPage = 0;
  } else {
    currentBookPage = index;
  }

  pages[currentBookPage].classList.add("active");
}

function nextBookPage() {
  showBookPage(currentBookPage + 1);
}

function prevBookPage() {
  showBookPage(currentBookPage - 1);
}