const nameCard = document.getElementById("nameCard");
const questionCard = document.getElementById("questionCard");
const questionText = document.getElementById("questionText");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const startBtn = document.getElementById("startBtn");

let yesScale = 1;
let moveIndex = 0;

// Predefined NO button positions
const positions = [
  { top: "20px", left: "20px" },
  { top: "20px", right: "20px", left: "auto" },
  { bottom: "20px", left: "20px", top: "auto" },
  { bottom: "20px", right: "20px", top: "auto", left: "auto" },
  { top: "50%", left: "10%", bottom: "auto" },
  { top: "50%", right: "10%", left: "auto", bottom: "auto" }
];

// Start
startBtn.addEventListener("click", () => {
  const name = document.getElementById("nameInput").value || "Cutie";
  questionText.innerText = `${name}, will you be my Valentine? 💘`;

  nameCard.classList.add("hidden");
  questionCard.classList.remove("hidden");
});

// NO button hops place to place 😈
noBtn.addEventListener("mouseenter", () => {
  const pos = positions[moveIndex];

  // Reset all positions first
  noBtn.style.top = "auto";
  noBtn.style.bottom = "auto";
  noBtn.style.left = "auto";
  noBtn.style.right = "auto";

  // Apply new position
  Object.assign(noBtn.style, pos);

  moveIndex = (moveIndex + 1) % positions.length;

  // YES grows bigger 💖
  yesScale += 0.12;
  yesBtn.style.transform = `scale(${yesScale})`;
});

// YES clicked 💘


yesBtn.addEventListener("click", () => {
  const romanticScreen = document.createElement("div");
  romanticScreen.className = "romantic-screen";

  romanticScreen.innerHTML = `
    <div class="romantic-card">
      <h1>🌹 It’s a YES! 🌹</h1>
      <p>
        Today just became a little more beautiful 💕<br>
        Thank you for being my Valentine 💖
      </p>

      <div class="romantic-gifs">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNyDi1PMJfPYmZDMR-e2VIwoCT3nSdA-dfvg&s" />
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSctfbWJovxulaLO73gvB-F7iHu8kPZVM2xzA&s" />
        <img src="https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif" />
      </div>

      <p>💌 Forever starts with a YES 💌</p>
    </div>
  `;

  document.body.appendChild(romanticScreen);
  launchConfetti();
});


// Romantic confetti 🌹
function launchConfetti() {
  const duration = 3000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 8,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff4d6d', '#ff6f91', '#ffd6e8']
    });
    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}
