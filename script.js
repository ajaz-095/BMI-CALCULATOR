const form = document.getElementById('bmi-form');
const weightInput = document.getElementById('weight');
const heightInput = document.getElementById('height');
const errorBox = document.getElementById('error');
const result = document.getElementById('result');
const bmiValue = document.getElementById('bmi-value');
const bmiCategory = document.getElementById('bmi-category');

const LIMITS = {
  kg: { min: 2, max: 500 },
  cm: { min: 50, max: 272 }
};

// Ghalat value par message return karta hai, sahi value par khali string
function validate(input, name, unit) {
  // badInput: number ki jagah kuch aur likha gaya ho (jaise "e" ya "--")
  if (input.validity.badInput) return `${name} must be a valid number.`;

  const text = input.value.trim();
  if (text === '') return `Please enter your ${name.toLowerCase()}.`;

  const value = Number(text);
  if (!Number.isFinite(value)) return `${name} must be a valid number.`;
  if (value <= 0) return `${name} must be greater than 0.`;

  const { min, max } = LIMITS[unit];
  if (value < min || value > max) {
    return `${name} must be between ${min} and ${max} ${unit}.`;
  }
  return '';
}

function clearErrors() {
  errorBox.textContent = '';
  [weightInput, heightInput].forEach((input) => input.removeAttribute('aria-invalid'));
}

function getCategory(bmi) {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal weight';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  clearErrors();
  result.hidden = true;

  const checks = [
    [weightInput, validate(weightInput, 'Weight', 'kg')],
    [heightInput, validate(heightInput, 'Height', 'cm')]
  ];
  const invalid = checks.filter(([, message]) => message);

  if (invalid.length) {
    invalid.forEach(([input]) => input.setAttribute('aria-invalid', 'true'));
    errorBox.textContent = invalid.map(([, message]) => message).join(' ');
    invalid[0][0].focus();
    return;
  }

  const weightKg = Number(weightInput.value);
  const heightM = Number(heightInput.value) / 100;
  // Screen par dikhne wale number ke hisaab se category
  const bmi = Math.round((weightKg / (heightM * heightM)) * 10) / 10;

  bmiValue.textContent = bmi.toFixed(1);
  bmiCategory.textContent = getCategory(bmi);
  result.hidden = false;
});

// User dobara type kare to purana error aur result hata do
[weightInput, heightInput].forEach((input) => {
  input.addEventListener('input', () => {
    clearErrors();
    result.hidden = true;
  });
});

form.addEventListener('reset', () => {
  clearErrors();
  result.hidden = true;
});
