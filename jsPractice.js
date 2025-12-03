const { jsx } = require("react/jsx-runtime");

const name = "John";
var age = 25;
const isStudent = true;
// var -> globally accessible hoijai,cant handle duplication
// let -> use kora bhalo
// const -> value change kora jabe  na
// default -> kichu na dile oita var hishbe dhore ne
// console.log(name);
console.log(age);
console.log(isStudent);

function greet(parameters) {
  console.log("Hello, " + name + "!");
}
greet();

// condition ? If_block : Else_Block
var valone = 20;
valone === 10 ? console.log("Value is 10") : console.log("Value is not 10");

// switch case  statement
let day = 3;
switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  case 4:
    console.log("Thursday");
    break;
  case 5:
    console.log("Friday");
    break;
  case 6:
    console.log("Saturday");
    break;
  case 7:
    console.log("Sunday");
    break;
  default:
    console.log("Invalid day");
}

// arrow function in js function sotre in a variable
const greet = () => {
  console.log("Hello, " + name + "!");
};
greet();

// function with parameters
const add = (a, b) => {
  return a + b;
};
console.log(add(5, 10));
