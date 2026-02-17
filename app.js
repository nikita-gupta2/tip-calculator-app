

console.log("js working");
// Inputs
const billInput = document.querySelector('.field input[type="number"]');
const peopleInput = document.querySelector('.people-label input[type="number"]');
const customTipInput = document.querySelector('.tip-grid input');

// Tip buttons
const tipButtons = document.querySelectorAll('.tip-grid button');

// Outputs
const tipAmountEl = document.querySelectorAll('.row h2')[0];
const totalAmountEl = document.querySelectorAll('.row h2')[1];

// Reset button
const resetBtn = document.querySelector('.reset');
const peopleField = document.querySelector('.people-label .input-box');
const errorText = document.querySelector('.error-text');

function showPeopleError() {
  errorText.style.display = 'inline';
  peopleField.classList.add('error');

  tipAmountEl.textContent = '$0.00';
  totalAmountEl.textContent = '$0.00';
}

function hidePeopleError() {
  errorText.style.display = 'none';
  peopleField.classList.remove('error');
}


let bill = 0;
let tipPercent = 0;
let people = 1;

function calculate() {
  if (bill === 0 || tipPercent === 0 || people === 0) {
    tipAmountEl.textContent = '$0.00';
    totalAmountEl.textContent = '$0.00';
    return;
  }

  const tip = bill * (tipPercent / 100);
  const tipPerPerson = tip / people;
  const totalPerPerson = (bill + tip) / people;

  tipAmountEl.textContent = `$${tipPerPerson.toFixed(2)}`;
  totalAmountEl.textContent = `$${totalPerPerson.toFixed(2)}`;
}


tipButtons.forEach(button => {
  button.addEventListener('click', () => {
    // Remove active from all buttons
    tipButtons.forEach(btn => btn.classList.remove('active'));

    // Add active to clicked button
    button.classList.add('active');

    // Read percentage (remove %)
    tipPercent = parseFloat(button.textContent);

    // Clear custom input
    customTipInput.value = '';

    calculate();
  });
});

customTipInput.addEventListener('input', () => {
  tipButtons.forEach(btn => btn.classList.remove('active'));
  tipPercent = parseFloat(customTipInput.value) || 0;
  calculate();
});

billInput.addEventListener('input', () => {
  bill = parseFloat(billInput.value) || 0;
  calculate();
});

peopleInput.addEventListener('input', () => {
  people = parseInt(peopleInput.value);

  if (!people || people === 0) {
    showPeopleError();
    return;
  }

  hidePeopleError();
  calculate();
});

resetBtn.addEventListener('click', () => {
  bill = 0;
  tipPercent = 0;
  people = 1;

  billInput.value = '';
  peopleInput.value = '';
  customTipInput.value = '';

  tipButtons.forEach(btn => btn.classList.remove('active'));

  tipAmountEl.textContent = '$0.00';
  totalAmountEl.textContent = '$0.00';
});