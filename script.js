
const form = document.getElementById("signupForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirmPassword");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmError = document.getElementById("confirmError");
const message = document.getElementById("message");

// Email validation
function validateEmail() {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailInput.value.trim())) {
        emailError.textContent = "Please enter a valid email address.";
        emailInput.classList.add("invalid");
        emailInput.classList.remove("valid");
        return false;
    }

    emailError.textContent = "";
    emailInput.classList.remove("invalid");
    emailInput.classList.add("valid");
    return true;
}

// Password validation
function validatePassword() {
    const password = passwordInput.value;

    if (password.length < 8) {
        passwordError.textContent =
            "Password must contain at least 8 characters.";
        passwordInput.classList.add("invalid");
        passwordInput.classList.remove("valid");
        return false;
    }

    if (!/[A-Z]/.test(password) ||
        !/[a-z]/.test(password) ||
        !/[0-9]/.test(password)) {

        passwordError.textContent =
            "Include uppercase, lowercase and a number.";

        passwordInput.classList.add("invalid");
        passwordInput.classList.remove("valid");
        return false;
    }

    passwordError.textContent = "";
    passwordInput.classList.remove("invalid");
    passwordInput.classList.add("valid");
    return true;
}

// Confirm password validation
function validateConfirmPassword() {
    if (confirmInput.value !== passwordInput.value ||
        confirmInput.value === "") {

        confirmError.textContent = "Passwords do not match.";
        confirmInput.classList.add("invalid");
        confirmInput.classList.remove("valid");
        return false;
    }

    confirmError.textContent = "";
    confirmInput.classList.remove("invalid");
    confirmInput.classList.add("valid");
    return true;
}

// Live validation
emailInput.addEventListener("input", validateEmail);

passwordInput.addEventListener("input", () => {
    validatePassword();

    if (confirmInput.value !== "") {
        validateConfirmPassword();
    }
});

confirmInput.addEventListener("input", validateConfirmPassword);

// Form submission
form.addEventListener("submit", function(event) {
    event.preventDefault();

    message.textContent = "";
    message.className = "";

    const isNameValid = nameInput.value.trim() !== "";
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmValid = validateConfirmPassword();

    if (!isNameValid) {
        nameInput.classList.add("invalid");
    } else {
        nameInput.classList.remove("invalid");
    }

    if (!form.checkValidity() ||
        !isNameValid ||
        !isEmailValid ||
        !isPasswordValid ||
        !isConfirmValid) {

        message.textContent = "Please correct the errors and complete all fields.";
        message.className = "error";
        return;
    }

    message.textContent = "Signup successful! Your details have been validated.";
    message.className = "success";

    form.reset();

    document.querySelectorAll(".valid, .invalid").forEach(input => {
        input.classList.remove("valid", "invalid");
    });

    emailError.textContent = "";
    passwordError.textContent = "";
    confirmError.textContent = "";
});
