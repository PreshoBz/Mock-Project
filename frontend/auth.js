// frontend/app.js

const messageEl = document.getElementById("message");
const registrationForm = document.getElementById("registrationForm");
const loginForm = document.getElementById("loginForm");

// REGISTRATION
registrationForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const userData = {
    name: document.getElementById("regName").value,
    email: document.getElementById("regEmail").value,
    password: document.getElementById("regPassword").value,
    role: document.getElementById("regRole").value,
  };
  console.log("Attempting fetch to: /api/users/register");
  console.log("Sending payload:", JSON.stringify(userData));
  try {
    const response = await fetch("/api/users/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
    const data = await response.json();
    if (response.ok) {
      messageEl.innerText = "Registration successful! Please login.";
      messageEl.style.color = "green";
      registrationForm.reset();
    } else {
      messageEl.innerText = data.error || "Registration failed.";
      messageEl.style.color = "red";
    }
  } catch (err) {
    messageEl.innerText = "Server error.";
  }
});

// LOGIN
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const loginData = {
    email: document.getElementById("loginEmail").value,
    password: document.getElementById("loginPassword").value,
  };

  try {
    const response = await fetch("/api/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(loginData),
    });
    const data = await response.json();
    if (response.ok) {
      localStorage.setItem("user", JSON.stringify(data.user));
      window.location.href = "dashboard.html";
    } else {
      messageEl.innerText = data.error || "Login failed.";
      messageEl.style.color = "red";
    }
  } catch (err) {
    messageEl.innerText = "Server error.";
  }
});
