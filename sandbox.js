let usernameInput = document.getElementById("usernameInput");
let passwordInput = document.getElementById("passwordInput");
let genderInput = document.getElementById("genderInput");
let output = document.getElementById("output");


submitBtn.addEventListener("click", getInfo);

let gender = document.querySelectorAll('input[type=radio]');

function getInfo(){
  //Check for Groups
  for(let i = 0; i <gender.length; i++){
    if(gender[i].checked){
    }
  }
  output.textContent = `username: ${usernameInput.value}, password: ${passwordInput.value}, gender: ${genderInput.value}`;
}
