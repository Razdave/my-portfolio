const form = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const formSuccess = document.getElementById('formSuccess');

function clearErrors() {
  emailError.textContent = '';
  passwordError.textContent = '';
  formSuccess.textContent = '';
}

function validateEmail(value) {
  return value.includes('@');
}

function validatePassword(value) {
  return value.length >= 8;
}

form.addEventListener('submit', function (event) {
  event.preventDefault();
  clearErrors();

  const emailValue = emailInput.value.trim();
  const passwordValue = passwordInput.value;
  let isValid = true;

  if (!validateEmail(emailValue)) {
    emailError.textContent = 'Email must contain @.';
    isValid = false;
  }

  if (!validatePassword(passwordValue)) {
    passwordError.textContent = 'Password must be at least 8 characters.';
    isValid = false;
  }

  if (isValid) {
    formSuccess.textContent = 'Login looks good!';
  }
});

emailInput.addEventListener('input', function () {
  if (validateEmail(emailInput.value.trim())) {
    emailError.textContent = '';
  }
});

passwordInput.addEventListener('input', function () {
  if (validatePassword(passwordInput.value)) {
    passwordError.textContent = '';
  }
});
