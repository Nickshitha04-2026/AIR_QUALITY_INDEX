// Toggle search functionality if needed
document.querySelector('.search-bar').addEventListener('keyup', function (e) {
    if (e.key === 'Enter') {
        alert('Searching for: ' + e.target.value);
        // Implement search functionality here
    }
});

// Login Button click event
document.querySelector('.login-btn').addEventListener('click', function () {
    alert('Login button clicked');
    // Add login functionality here
});
