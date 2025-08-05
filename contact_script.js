document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const organization = document.getElementById('organization').value;
    const message = document.getElementById('message').value;
    const notRobot = document.getElementById('notRobot').checked;

    if (!notRobot) {
        alert("Please verify that you are not a robot.");
        return;
    }

    if (!name || !phone || !email || !message) {
        alert("Please fill in all required fields.");
        return;
    }

    alert(`Thank you, ${name}! Your message has been sent successfully.`);
    document.getElementById('contactForm').reset();
});
