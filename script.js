// 🎉 Part 1: Event Handling
document.getElementById("clickBtn").addEventListener("click", function() {
  document.getElementById("message").textContent = "Button clicked! 🎉";
});

// 🎮 Part 2: Interactive Elements
// 1. Light/Dark Mode Toggle
document.getElementById("toggleTheme").addEventListener("click", function() {
  document.body.classList.toggle("dark-mode");
});

// 2. Counter Game
let count = 0;
document.getElementById("increase").addEventListener("click", function() {
  count++;
  document.getElementById("counter").textContent = count;
});

document.getElementById("decrease").addEventListener("click", function() {
  count--;
  document.getElementById("counter").textContent = count;
});

// 📋✅ Part 3: Form Validation
document.getElementById("signupForm").addEventListener("submit", function(event) {
  event.preventDefault(); // Stop form from submitting by default

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  let isValid = true;

  // Name Validation
  if (name === "") {
    document.getElementById("nameError").textContent = " Name is required";
    isValid = false;
  } else {
    document.getElementById("nameError").textContent = "";
  }

  // Email Validation (basic regex)
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    document.getElementById("emailError").textContent = " Enter a valid email";
    isValid = false;
  } else {
    document.getElementById("emailError").textContent = "";
  }

  // Password Validation (min 6 chars)
  if (password.length < 6) {
    document.getElementById("passwordError").textContent = " Password must be at least 6 characters";
    isValid = false;
  } else {
    document.getElementById("passwordError").textContent = "";
  }

  // If valid, show success
  if (isValid) {
    document.getElementById("formSuccess").textContent = "✅ Form submitted successfully!";
  }
});
