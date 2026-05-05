const API_BASE = "https://api.freeapi.app/api/v1/users";
let token = null;

function showMessage(msg, type = "info") {
  const el = document.getElementById("message");
  el.textContent = msg;
  el.className = `text-center text-sm ${type === "error" ? "text-red-600" : "text-green-600"}`;
}

// Register
document.getElementById("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  showMessage("Registering...");
  const body = {
    email: document.getElementById("reg-email").value,
    password: document.getElementById("reg-password").value,
    role: "ADMIN",
    username: document.getElementById("reg-username").value
  };
  try {
    const res = await fetch(`${API_BASE}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const data = await res.json();
    if (res.ok) showMessage("Registered successfully!");
    else showMessage(data.message || "Registration failed", "error");
  } catch (err) {
    showMessage("Error registering user", "error");
  }
});

// Login
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  showMessage("Logging in...");
  const body = {
    username: document.getElementById("login-username").value,
    password: document.getElementById("login-password").value
  };
  try {
    const res = await fetch(`${API_BASE}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const data = await res.json();
    if (res.ok) {
      token = data.token;
      showMessage("Logged in successfully!");
    } else {
      showMessage(data.message || "Login failed", "error");
    }
  } catch (err) {
    showMessage("Error logging in", "error");
  }
});

// Logout
document.getElementById("logoutBtn").addEventListener("click", async () => {
  if (!token) return showMessage("Not logged in", "error");
  showMessage("Logging out...");
  try {
    const res = await fetch(`${API_BASE}/logout`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` }
    });
    if (res.ok) {
      token = null;
      showMessage("Logged out successfully!");
    } else {
      showMessage("Logout failed", "error");
    }
  } catch (err) {
    showMessage("Error logging out", "error");
  }
});

// Current User
document.getElementById("profileBtn").addEventListener("click", async () => {
  if (!token) return showMessage("Not logged in", "error");
  showMessage("Fetching profile...");
  try {
    const res = await fetch(`${API_BASE}/current-user`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    if (res.ok) {
      document.getElementById("profile").textContent = JSON.stringify(data, null, 2);
      showMessage("Profile loaded!");
    } else {
      showMessage(data.message || "Failed to fetch profile", "error");
    }
  } catch (err) {
    showMessage("Error fetching profile", "error");
  }
});
