function registerUser() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (name && email && password) {
        localStorage.setItem("userEmail", email);
        localStorage.setItem("userName", name);
        alert("Registration Successful!");
        window.location.href = "login.html";
    } else {
        alert("Please fill all fields.");
    }
}

function loginUser() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const storedEmail = localStorage.getItem("userEmail");

    if (email === storedEmail) {
        alert("Login Successful!");
        window.location.href = "index.html";
    } else {
        alert("Invalid credentials.");
    }
}