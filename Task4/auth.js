function register() {
  const username = document.getElementById("regUser").value;
  const password = document.getElementById("regPass").value;

  if (username === "" || password === "") {
    alert("Please fill all fields");
    return;
  }

  localStorage.setItem(username, password);
  alert("Registration successful!");
}

function login() {
  const username = document.getElementById("loginUser").value;
  const password = document.getElementById("loginPass").value;

  const storedPassword = localStorage.getItem(username);

  if (storedPassword === password) {
    localStorage.setItem("loggedInUser", username);
    window.location.href = "dashboard.html";
  } else {
    document.getElementById("message").innerText = "Invalid username or password";
  }
}
