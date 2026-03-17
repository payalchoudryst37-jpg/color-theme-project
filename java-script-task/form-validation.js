const form = document.getElementById('registrationForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    if(nameInput.value.trim() === "") {
        showError(nameInput, "Name is required");
        valid = false;
    } else {
        hideError(nameInput);
    }

   
    if(emailInput.value.trim() === "") {
        showError(emailInput, "Email is required");
        valid = false;
    } else if(!isValidEmail(emailInput.value.trim())) {
        showError(emailInput, "Email is invalid");
        valid = false;
    } else {
        hideError(emailInput);
    }

    if(passwordInput.value.trim() === "") {
        showError(passwordInput, "Password is required");
        valid = false;
    } else if(passwordInput.value.trim().length < 6) {
        showError(passwordInput, "Password must be at least 6 characters");
        valid = false;
    } else {
        hideError(passwordInput);
    }

    if(valid) {
        alert("Form submitted successfully!");
        form.reset();
    }
});

function showError(input, message) {
    const error = input.parentElement.querySelector('.error-message');
    error.innerText = message;
    error.style.display = 'block';
    input.style.borderColor = '#ff4757';
}

function hideError(input) {
    const error = input.parentElement.querySelector('.error-message');
    error.innerText = '';
    error.style.display = 'none';
    input.style.borderColor = '#a6c1ee';
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}