let selectedSides = null;

// Handle dice type selection
document.querySelectorAll('.box').forEach(button => {
  button.addEventListener('click', () => {
    selectedSides = parseInt(button.getAttribute('data-sides'));

    // Remove 'selected' from all buttons
    document.querySelectorAll('.box').forEach(btn => btn.classList.remove('selected'));

    // Add 'selected' to the clicked one
    button.classList.add('selected');

    console.log(`Selected die: d${selectedSides}`);
  });
});

// Handle roll button click
document.getElementById('rollBtn').addEventListener('click', () => {
  const quantity = parseInt(document.getElementById('quantity').value, 10);

  if (!selectedSides) {
    alert("Please select a dice type first!");
    return;
  }

  if (isNaN(quantity) || quantity < 1) {
    alert("Please enter a valid number of dice.");
    return;
  }

  let rolls = [];
  let total = 0;

  for (let i = 0; i < quantity; i++) {
    let result = rollDice(selectedSides);
    rolls.push(result);
    total += result;
  }

  document.getElementById('resultBox').textContent =
    `Rolls: ${rolls.join(', ')}\nTotal: ${total}`;
});

// Dice rolling logic
function rollDice(sides) {
  return Math.floor(Math.random() * sides) + 1;
}
