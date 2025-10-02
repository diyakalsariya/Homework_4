let target = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let guessed = false;

while (!guessed) {
  let guess = prompt("Guess a number between 1 and 100:");
  if (guess === null) {
    alert("You quit the game.");
    break;
  }
  guess = Number(guess);
  attempts++;

  if (guess === target) {
    alert(`Correct! It took you ${attempts} attempts to guess the correct number.`);
    guessed = true;
  } else if (guess < target) {
    alert("Too low, guess again.");
  } else if (guess > target) {
    alert("Too high, guess again.");
  }
}
