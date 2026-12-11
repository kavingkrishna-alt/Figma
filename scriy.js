
function showMessage() {
    alert("Welcome to Saveetha Sports Day 2026!");
}

document.getElementById("registrationForm").addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Registration Successful! All the best!");

    document.getElementById("registrationForm").reset();

});
