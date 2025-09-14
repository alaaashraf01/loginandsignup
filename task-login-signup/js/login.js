const loginForm = document.querySelector("form");
const message = document.createElement("p");
message.classList.add("mt-2", "fw-bold");
loginForm.appendChild(message);

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();

  let email = document.querySelector('input[placeholder="Enter Your Email"]').value.trim();
  let password = document.querySelector('input[placeholder="Enter the password"]').value.trim();

  let savedUser = JSON.parse(localStorage.getItem("user"));

  if (savedUser && email === savedUser.email && password === savedUser.password) {
   window.location.href = "page.html";
  } else {
    message.textContent = "Invalid email or password";
    message.style.color = "red";
  }
});
