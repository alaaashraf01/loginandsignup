
  const form = document.querySelector("form");
  const message = document.createElement("p"); 
  form.appendChild(message);

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.querySelector('input[placeholder="Enter Your Name"]').value.trim();
    let email = document.querySelector('input[placeholder="Enter Your Email"]').value.trim();
    let password = document.querySelector('input[placeholder="Enter the password"]').value.trim();

    if (name === "" || email === "" || password === "") {
      message.textContent = "Please fill all fields";
      message.style.color = "red";
      return;
    }

    let user = { name, email, password };
    localStorage.setItem("user", JSON.stringify(user));

    message.textContent = " success";
    message.style.color = "green";
  });

