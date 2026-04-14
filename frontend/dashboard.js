// frontend/dashboard.js

document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) {
    window.location.href = "index.html";
    return;
  }

  document.getElementById("userName").innerText = user.name;
  document.getElementById("userRole").innerText = user.role;

  if (user.role === "Student") {
    document.getElementById("studentView").classList.remove("hidden");
    loadAvailableSessions();
  } else if (user.role === "Tutor") {
    document.getElementById("tutorView").classList.remove("hidden");
    loadTutorSessions();
  }
});

// STUDENT: Enroll in a session
async function enroll(sessionId) {
  const user = JSON.parse(localStorage.getItem("user"));
  try {
    const response = await fetch("/api/enroll", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ student_id: user.id, session_id: sessionId }),
    });
    if (response.ok) {
      alert("Enrolled!");
      loadAvailableSessions();
    } else {
      alert("Enrollment failed.");
    }
  } catch (err) {
    console.error(err);
  }
}

async function loadAvailableSessions() {
  const list = document.getElementById("sessionList");
  const response = await fetch("/api/sessions");
  const sessions = await response.json();
  list.innerHTML = sessions
    .map(
      (s) => `
    <div class="session-card">
      <h4>${s.subject}</h4>
      <p>${s.day_of_week} at ${s.start_time}</p>
      <button onclick="enroll(${s.session_id})">Enroll</button>
    </div>
  `,
    )
    .join("");
}

// TUTOR: Create a session
document
  .getElementById("createSessionForm")
  .addEventListener("submit", async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));
    const sessionData = {
      tutorId: user.id,
      subject: document.getElementById("sessionSubject").value,
      day: document.getElementById("sessionDay").value,
      time: document.getElementById("sessionTime").value,
      capacity: document.getElementById("sessionCapacity").value,
    };

    const response = await fetch("/api/sessions/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(sessionData),
    });
    if (response.ok) {
      alert("Created!");
      loadTutorSessions();
    }
  });

// Add this to your dashboard.js to make sure the tutor's list refreshes correctly
async function loadTutorSessions() {
  const user = JSON.parse(localStorage.getItem("user"));
  const list = document.getElementById("myTutorSessions");

  try {
    const response = await fetch(`/api/sessions/tutor/${user.id}`);
    const sessions = await response.json();

    list.innerHTML =
      sessions.length === 0
        ? "<p>You haven't created any sessions yet.</p>"
        : sessions
            .map(
              (s) => `
        <div class="session-card">
          <h4>${s.subject}</h4>
          <p><strong>Day:</strong> ${s.day_of_week}</p>
          <p><strong>Time:</strong> ${s.start_time}</p>
          <p><strong>Enrolled:</strong> ${s.current_enrolled || 0} / ${s.capacity}</p>
        </div>
      `,
            )
            .join("");
  } catch (err) {
    console.error("Error loading tutor sessions:", err);
  }
}
// Add this to your frontend/dashboard.js

async function enroll(sessionId) {
    const user = JSON.parse(localStorage.getItem("user"));
    const response = await fetch("/api/enroll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ student_id: user.id, session_id: sessionId }),
    });
    if (response.ok) {
        alert("Enrolled!");
        loadAvailableSessions(); // Refresh the list
    }
}

async function deleteSession(sessionId) {
    if (!confirm("Are you sure?")) return;
    
    // You will need a route for this: app.delete('/api/sessions/:id', ...)
    const response = await fetch(`/api/sessions/${sessionId}`, { method: 'DELETE' });
    if (response.ok) {
        alert("Session cancelled.");
        loadTutorSessions(); // Refresh the list
    }
}

// LOGOUT
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("user");
  window.location.href = "index.html";
});
