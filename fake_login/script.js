if (!localStorage.fakeLoginUsers) {
  localStorage.fakeLoginUsers = "special_user"
}
const params = new URLSearchParams(window.location.search)
if (params.has("username")) {
  document.getElementById("content-div").style.display = "none"
  
  const users = localStorage.fakeLoginUsers.split(" ")
  
  if (users.includes(params.get("username"))) {
    document.getElementById("error-div").style.display = "none"
    document.getElementById("username").textContent = params.get("username")
  }
  else {
    document.getElementById("user-div").style.display = "none"
    document.getElementById("errorname").textContent = "Error: User not found: " + params.get("username")
  }
}
else {
  document.getElementById("user-div").style.display = "none"
  document.getElementById("error-div").style.display = "none"

  document.getElementById("submit").onclick = () => {
    let username = document.getElementById("input").value
    if (/^[a-zA-Z0-9_]+$/.test(username)) {
      localStorage.fakeLoginUsers += " " + username
      window.location.href = "./?username=" + username
    }
    else if (username === "") {
      document.getElementById("error-div").style.display = ""
      document.getElementById("content-div").style.display = "none"
      document.getElementById("errorname").textContent = "Error: Username must not be empty"
    }
    else {
      document.getElementById("error-div").style.display = ""
      document.getElementById("content-div").style.display = "none"
      document.getElementById("errorname").textContent = "Error: Username must only contain alphanumeric characters and underscores"
    }
  }
}
