const choices = ["rock", "paper", "scissors"];

let playerScore = 0;
let computerScore = 0;
let drawScore = 0;

const playerScoreEl = document.getElementById("playerScore");
const computerScoreEl = document.getElementById("computerScore");
const drawScoreEl = document.getElementById("drawScore");

const statusEl = document.getElementById("status");
const playerPickEl = document.getElementById("playerPick");
const computerPickEl = document.getElementById("computerPick");

function computerChoice() {
  const idx = Math.floor(Math.random() * choices.length);
  return choices[idx];
}

function decideWinner(player, comp) {
  if (player === comp) return "draw";

  const win =
    (player === "rock" && comp === "scissors") ||
    (player === "paper" && comp === "rock") ||
    (player === "scissors" && comp === "paper");

  return win ? "player" : "computer";
}

function pretty(choice) {
  if (choice === "rock") return "✊ Rock";
  if (choice === "paper") return "✋ Paper";
  return "✌️ Scissors";
}

function updateUI(player, comp, result) {
  playerPickEl.textContent = pretty(player);
  computerPickEl.textContent = pretty(comp);

  if (result === "draw") {
    statusEl.textContent = "It’s a draw!";
  } else if (result === "player") {
    statusEl.textContent = "You win!";
  } else {
    statusEl.textContent = "Computer wins!";
  }

  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;
  drawScoreEl.textContent = drawScore;
}

document.querySelectorAll(".btn[data-choice]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const player = btn.dataset.choice;
    const comp = computerChoice();
    const result = decideWinner(player, comp);

    if (result === "player") playerScore++;
    else if (result === "computer") computerScore++;
    else drawScore++;

    updateUI(player, comp, result);
  });
});

document.getElementById("resetBtn").addEventListener("click", () => {
  playerScore = 0;
  computerScore = 0;
  drawScore = 0;

  playerScoreEl.textContent = "0";
  computerScoreEl.textContent = "0";
  drawScoreEl.textContent = "0";

  playerPickEl.textContent = "—";
  computerPickEl.textContent = "—";
  statusEl.textContent = "Choose an option to start.";
});
