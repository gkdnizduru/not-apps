const baseUrl = "https://secure-notes-api-ralw.onrender.com/api/"


 function getFormValues() {
    return{
  username:document.getElementById("username").value,
  email: document.getElementById("email").value,
  password: document.getElementById("password").value
 };
}

const registerContainer = document.getElementById("registerContainer")
const loginContainer = document.getElementById("loginContainer")
const registerBtn = document.getElementById("registerBtn");

document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();



     registerBtn.textContent = "Kayıt yapılıyor...";
    registerBtn.disabled = true;
    


    const { username, email, password} = getFormValues();

 fetch(baseUrl +"Users/Register", {
    method: "POST",
    body: JSON.stringify({username,email,password}),
    headers: {"Content-type": "application/json; charset=UTF-8"}
    
  })
  .then((res) => {
     if(res.ok) {
          login() 
     } else {
        registerBtn.textContent = "Kayıt Ol";
registerBtn.disabled = false;

 
     }
  })
  
});


function register() {
loginContainer.classList.add("hidden")
registerContainer.classList.remove("hidden")
}


function login() {
    registerContainer.classList.add("hidden")
    loginContainer.classList.remove("hidden")



}

// fetch ile post isteği