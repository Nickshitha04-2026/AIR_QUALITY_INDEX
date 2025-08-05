document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the form from submitting

    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    const messageElement = document.getElementById('loginMessage');

    // Simple validation (replace with your own logic)
    if (username === "admin" && password === "password") {
        messageElement.textContent = "Login successful!";
        messageElement.style.color = "green";
    } else {
        messageElement.textContent = "Invalid username or password.";
        messageElement.style.color = "red";
    }
});

document.getElementById('signUpForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the form from submitting

    const username = document.getElementById('signupUsername').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const messageElement = document.getElementById('signupMessage');

    // Simple validation
    if (password !== confirmPassword) {
        messageElement.textContent = "Passwords do not match.";
        messageElement.style.color = "red";
    } else {
        messageElement.textContent = "Sign up successful!";
        messageElement.style.color = "green";
        // Here you could also send the data to a server
    }
});

// Switching between forms
document.getElementById('showSignup').addEventListener('click', function() {
    document.getElementById('loginSection').classList.add('hidden');
    document.getElementById('signupSection').classList.remove('hidden');
});

document.getElementById('showLogin').addEventListener('click', function() {
    document.getElementById('signupSection').classList.add('hidden');
    document.getElementById('loginSection').classList.remove('hidden');
});
