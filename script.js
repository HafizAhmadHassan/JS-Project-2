let rangeInput = document.getElementById("rangeInput");
let lengthValue = document.getElementById("lengthValue");
let uppercaseCheckbox = document.getElementById("uppercase");
let numericCheckbox = document.getElementById("numeric");
let symbolsCheckbox = document.getElementById("symbols");
let genBtn = document.getElementById("genBtn");

let passBox = document.getElementById("passBox");

rangeInput.addEventListener("input", () => {
  lengthValue.innerText = rangeInput.value 
});

genBtn.addEventListener("click", () => {
  passBox.value = generatePassword();

});

let lowercase = "abcdefghijklmnopqrstuvwxyz";
let uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let numbers = "0123456789";
let symbols = "!@#$%^&*()_+~`|}{[]:;?><,./-=";
let length = 8;
let pass = "";
function generatePassword(){

  let allChars = lowercase;

  if(uppercaseCheckbox.checked){
    allChars += uppercase;
  }
  if(numericCheckbox.checked){
    allChars += numbers;
  }
  if(symbolsCheckbox.checked){
    allChars += symbols;
  }

  pass = "";
  length = rangeInput.value;

  // randomise allChars based on length

  allChars = allChars.split('').sort(() => Math.random() - 0.5).join('');
 
  for(let i=0; i<length; i++){
  
    // ensures at least one character from each selected type
    if(uppercaseCheckbox.checked && i === 0){
      pass += uppercase.charAt(Math.floor(Math.random() * uppercase.length));
    } else if(numericCheckbox.checked && i === 1){
      pass += numbers.charAt(Math.floor(Math.random() * numbers.length));
    } else if(symbolsCheckbox.checked && i === 2){
      pass += symbols.charAt(Math.floor(Math.random() * symbols.length));
    } else {
      pass += allChars.charAt(Math.floor(Math.random() * allChars.length));
    }

  }

  return pass;

}

// copy to clipboard already done in html file
let copyIcon = document.getElementById("copyIcon");

copyIcon.addEventListener("click", () => {
  navigator.clipboard.writeText(passBox.value);
});


