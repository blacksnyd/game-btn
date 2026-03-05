const gameDiv = document.getElementById("game");
const buttons = [...document.querySelectorAll("#game button")];
const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {

  gameDiv.classList.remove("d-none");
  startBtn.classList.add("d-none");

  const winnerIndex = Math.floor(Math.random() * buttons.length) + 1;
  const winner = buttons[winnerIndex];

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      if (button === winner) {
        alert("Bon bouton");
        gameDiv.classList.add("d-none");
        startBtn.classList.remove("d-none");
      } else {
        alert("Mauvais bouton");
      }
    });
  });
})
