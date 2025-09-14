 let savedUser = JSON.parse(localStorage.getItem("user"));
      if (savedUser) {
        document.getElementById("welcome").textContent = `Welcome ${savedUser.name}`;
      } else {
        
        window.location.href = "login.html";
      }
      document.getElementById("logoutBtn").addEventListener("click", function() {
        localStorage.removeItem("user");
        window.location.href = "login.html"; 
      });