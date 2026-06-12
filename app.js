
//problem no 1
let firstName = prompt("Enter your first name:");
let lastName = prompt("Enter your last name:");

let fullName = firstName + " + lastName";

alert("Hello " + fullName + "! Welcome.");
console.log("Full Name: " + fullName);

//problem no 2

let phone = prompt("Enter your favorite mobile phone model:");

let length = phone.length;

document.write("My favorite phone is: " + phone + "<br>");
document.write("Length of string: " + length);

//problem no 3

let word = "Pakistani";
let index = word.indexOf("n");

document.write("Word: " + word + "<br>");
document.write("Index of 'n': " + index);

//problem no 4

let str = "Hello World";
let lastIndex = str.lastIndexOf("l");

document.write("String: " + str + "<br>");
document.write("Last index of 'l': " + lastIndex);

//problem no 5

let str = "Pakistani";
let charAt3 = str.charAt(3);

console.log("String: " + str);
console.log("Character at index 3: " + charAt3);

//problem no 6

let firstName = prompt("Enter your first name:");
let lastName = prompt("Enter your last name:");

let fullName = firstName.concat(" ", lastName);

alert("Hello, " + fullName + "! Welcome.");

//problem no 7

let city = "Hyderabad";
let newCity = city.replace("Hyder", "Islam");

console.log("City: " + city);
console.log("After replacement: " + newCity);


//problem no 8

let message = "Ali and Sami are best friends. They play cricket and football together.";
let newMessage = message.replaceAll("and", "&");

console.log(newMessage);

//problem no 9

let str = "472";
let num = Number(str); 

console.log("Value: " + str);
console.log("Type: " + typeof str);
console.log("Value: " + num);
console.log("Type: " + typeof num);

//problem no 10

let input = prompt("Enter some text:");
let upperCase = input.toUpperCase();

console.log("User input: " + input);
console.log("Upper case: " + upperCase);

//problem no 11

let input = prompt("Enter some text:");
let titleCase = input.charAt(0).toUpperCase() + input.slice(1).toLowerCase();

console.log("User input: " + input);
console.log("Title case: " + titleCase);

//problem no 12

var num = 35.36;
let str = num.toString();
let result = str.replace(".", "");

console.log("Number: " + num);
console.log("Result: " + result);

//problem no 13

let username = prompt("Enter username:");

let invalidChars = ["@", ",", ".", "!"];
let hasInvalid = false;

for (let i = 0; i < username.length; i++) {
  let charCode = username.charCodeAt(i);
  

  if (charCode === 64 || charCode === 44 || charCode === 46 || charCode === 33) {
    hasInvalid = true;
    break;
  }
}

if (hasInvalid) {
  alert("Invalid username! Please enter a username without @ , . !");
} else {
  alert("Valid username: " + username);
}

//problem no 14

let A = ["cake", "apple pie", "cookie", "chips", "patties"];
let searchItem = prompt("Enter item to search:");
let found = A.some(item => item.toLowerCase() === searchItem.toLowerCase());

if (found) {
  alert(searchItem + " is found in the list");
} else {
  alert(searchItem + " is NOT found in the list");
}

//problem no 15


let password = prompt("Enter password:");
let isValid = true;
let message = "";

if (password.length < 6) {
  isValid = false;
  message = "Password must be at least 6 characters long";
}

let firstCharCode = password.charCodeAt(0);
if (firstCharCode >= 48 && firstCharCode <= 57) {
  isValid = false;
  message = "Password can not begin with a number";
}

let hasLetter = false;
let hasNumber = false;

for (let i = 0; i < password.length; i++) {
  let code = password.charCodeAt(i);
  
 
  if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
    hasLetter = true;
  }
 
  if (code >= 48 && code <= 57) {
    hasNumber = true;
  }
}

if (!hasLetter || !hasNumber) {
  isValid = false;
  message = "Password must contain both alphabets and numbers";
}

if (isValid) {
  alert("Password is valid!");
} else {
  alert("Entered password: " + password + "\n" + message + "\nPlease enter a valid password");
}


//problem no 16

var university = "University of Karachi";

var arr = university.split(" ");

console.log(arr);
for (let i = 0; i < arr.length; i++) {
  document.write(arr[i] + "<br>");
}

//problem no 17

let input = prompt("Enter some text:");
let lastChar1 = input.charAt(input.length - 1);


let lastChar2 = input[input.length - 1];

alert("User input: " + input + "\nLast character of input: " + lastChar1);

//problem no 18


let text = "The quick brown fox jumps over the lazy dog";
let lowerText = text.toLowerCase();
let words = lowerText.split(" ");


let count = 0;
for (let i = 0; i < words.length; i++) {
  if (words[i] === "the") {
    count++;
  }
}

console.log("Text: " + text);
console.log("There are " + count + " occurrence(s) of word 'the'");
alert("Text: " + text + "\nThere are " + count + " occurrence(s) of word 'the'");