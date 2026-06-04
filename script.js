// ========================================
// ELEMENT SELECT
// ========================================

// Form select kiya
let signupForm =
document.getElementById("signupForm");

// Email input select kiya
let email =
document.getElementById("email");

// Password input select kiya
let password =
document.getElementById("password");

// Message paragraph select kiya
let message =
document.getElementById("message");

// Show password button
let togglePassword =
document.getElementById("togglePassword");



// ========================================
// SHOW / HIDE PASSWORD
// ========================================

// Button click pe password show/hide hoga
togglePassword.addEventListener("click", function () {

  // Agar password hidden hai
  if (password.type === "password") {

    // Text bana do
    password.type = "text";

    togglePassword.textContent = "Hide";

  } else {

    // Dobara hidden
    password.type = "password";

    togglePassword.textContent = "Show";
  }

});



// ========================================
// FORM SUBMIT
// ========================================

// Form submit event
signupForm.addEventListener("submit", function (e) {

  // Page refresh stop kiya
  e.preventDefault();


  // User input values
  let emailValue = email.value.trim();

  let passwordValue =
  password.value.trim();


  // ========================================
  // EMPTY FIELD VALIDATION
  // ========================================

  // Agar fields empty hain
  if (!emailValue || !passwordValue) {

    // Error message
    message.textContent =
    "All fields are required!";

    // Error class add
    message.className = "error";

    return;
  }


  // ========================================
  // EMAIL VALIDATION
  // ========================================

  // @ check kiya
  if (!emailValue.includes("@")) {

    message.textContent =
    "Please enter a valid email!";

    message.className = "error";

    return;
  }


  // ========================================
  // PASSWORD LENGTH
  // ========================================

  // Minimum 6 characters
  if (passwordValue.length < 6) {

    message.textContent =
    "Password must be at least 6 characters!";

    message.className = "error";

    return;
  }


  // ========================================
  // SUCCESS
  // ========================================

  // Success message
  message.textContent =
  "Signed Up Successfully!";

  // Green color class
  message.className = "success";


  // Form reset
  signupForm.reset();

});