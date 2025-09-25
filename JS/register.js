const registerForm = document.getElementById("registerForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const ageInput = document.getElementById("age");
const genderInputs = document.querySelectorAll('input[name="gender"]');

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const ageError = document.getElementById("ageError");
const genderError = document.getElementById("genderError");

function validateName() {
  const name = nameInput.value.trim();
  if (name === "") {
    nameError.innerText = "Name is required.";
    return false;
  } else {
    nameError.innerText = "";
    return true;
  }
}

function validateEmail() {
  const email = emailInput.value.trim();
  if (email === "" || !email.includes("@") || !email.includes(".")) {
    emailError.innerText = "Valid email is required (must include '@' and '.').";
    return false;
  } else {
    emailError.innerText = "";
    return true;
  }
}

function validatePassword() {
  const password = passwordInput.value;
  if (password.length < 6) {
    passwordError.innerText = "Password must be at least 6 characters.";
    return false;
  } else {
    passwordError.innerText = "";
    return true;
  }
}

function validateAge() {
  const age = parseInt(ageInput.value.trim());
  if (isNaN(age) || age < 1) {
    ageError.innerText = "Age must be a number greater than 0.";
    return false;
  } else {
    ageError.innerText = "";
    return true;
  }
}

function validateGender() {
  const genderSelected = Array.from(genderInputs).some(input => input.checked);
  if (!genderSelected) {
    genderError.innerText = "Please select a gender.";
    return false;
  } else {
    genderError.innerText = "";
    return true;
  }
}

nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
passwordInput.addEventListener("input", validatePassword);
ageInput.addEventListener("input", validateAge);
genderInputs.forEach(input => input.addEventListener("change", validateGender));

registerForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();
  const isAgeValid = validateAge();
  const isGenderValid = validateGender();

  if (isNameValid && isEmailValid && isPasswordValid && isAgeValid && isGenderValid) {
    window.location.href = "../HTML/Home.html";
  }
});
