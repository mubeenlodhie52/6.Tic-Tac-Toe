let boxes = [];
for (let i = 1; i <= 9; i++) boxes.push(document.getElementById(`box${i}`));

let display = document.getElementById("display");
let resBtn = document.getElementById("resBtn");

let track = 1;
let listeners = [];

function winCondition(a, b, c) {
  const box1 = window[`box${a}`];
  const box2 = window[`box${b}`];
  const box3 = window[`box${c}`];

  const val1 = box1.innerText.trim();
  const val2 = box2.innerText.trim();
  const val3 = box3.innerText.trim();

  if (val1 && val1 === val2 && val2 === val3) {
    display.innerText = `🎉 Player ${val1} wins! 🎉`;
    // Highlight winning boxes
    [box1, box2, box3].forEach(box => box.classList.add("win"));
    removeAllListeners();
    return true;
  }
  return false;
}

function checkAllWins() {
  return (
    winCondition(1,2,3) || winCondition(4,5,6) || winCondition(7,8,9) ||
    winCondition(1,4,7) || winCondition(2,5,8) || winCondition(3,6,9) ||
    winCondition(1,5,9) || winCondition(3,5,7)
  );
}

function handleClick(n) {
  const box = window[`box${n}`];
  if (box.clicked) return;

  if (track % 2 === 0) {
    box.innerText = "O";
    box.classList.add("O");
  } else {
    box.innerText = "X";
    box.classList.add("X");
  }

  box.clicked = true;
  track++;

  if (!checkAllWins() && track > 9) display.innerText = "😐 It's a draw!";
}

function removeAllListeners() {
  boxes.forEach((box, i) => {
    box.removeEventListener("click", listeners[i]);
  });
}

function game() {
  boxes.forEach((box, i) => {
    const listener = () => handleClick(i + 1);
    listeners.push(listener);
    box.addEventListener("click", listener);
  });
}

game();

// Reset game
resBtn.addEventListener("click", () => {
  window.location.reload();
});
