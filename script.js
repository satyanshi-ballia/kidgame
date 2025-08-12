const colors = [
  { name: "Red", value: "#ff0000" },
  { name: "Blue", value: "#0000ff" },
  { name: "Green", value: "#00ff00" },
  { name: "Yellow", value: "#ffff00" },
  { name: "Purple", value: "#800080" },
  { name: "Orange", value: "#ffa500" }
];

let score = 0;
const colorNameEl = document.getElementById("color-name");
const buttonsContainer = document.getElementById("color-buttons");
const scoreEl = document.getElementById("score");
const feedbackEl = document.getElementById("feedback");

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function setNewRound() {
  feedbackEl.textContent = "";

  // Pick correct answer
  const correct = colors[Math.floor(Math.random() * colors.length)];
  colorNameEl.textContent = correct.name;

  // Shuffle and pick 4 colors including correct one
  const shuffled = shuffle([...colors]);
  if (!shuffled.includes(correct)) shuffled[0] = correct;
  const choices = shuffle(shuffled.slice(0, 4));

  // Clear buttons
  buttonsContainer.innerHTML = "";

  choices.forEach(color => {
    const btn = document.createElement("button");
    btn.className = "color-button";
    btn.style.backgroundColor = color.value;
    btn.onclick = () => checkAnswer(color.name, correct.name);
    buttonsContainer.appendChild(btn);
  });
}

function checkAnswer(selected, correct) {
  if (selected === correct) {
    score++;
    feedbackEl.textContent = "✅ Correct!";
    feedbackEl.style.color = "green";
  } else {
    feedbackEl.textContent = "❌ Try Again!";
    feedbackEl.style.color = "red";
  }
  scoreEl.textContent = score;
  setTimeout(setNewRound, 1000);
}

setNewRound();
