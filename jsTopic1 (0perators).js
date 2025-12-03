// Variable Declaration and Data Types in JS
// null
import { jsx } from "react/jsx-runtime";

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
    //day == 1 hoile eta run hbe
    console.log("Monday");
    break;
  case 2:
    //day == 2 hoile eta run hbe
    console.log("Tuesday");
    break;
  case 3:
    //day == 3 hoile eta run hbe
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
// const greet = () => {
//   console.log("Hello, " + name + "!");
// };
// greet();

// function with parameters
const add = (a, b) => {
  return a + b;
};
console.log(add(5, 10));

console.log("Ifaz Alamgir");
name = "Tonyyy";
console.log(name);
price = 99.99;
console.log(price);
x = null;
y = undefined;
radius = 40;
isFollo = false;
console.log(x);
console.log(y);
console.log(radius);
console.log(isFollo);
let fullName = "Ifaz"; // we can change the value of let
fullName = "Alamgir";
console.log(fullName);
let aGe = 24; // we dont need to use let multiple times to change the value
age = 36;
console.log(aGe);

var Age = 24;
var Age = 86; // we need to use var multiple times here to update
console.log(Age);

const PI = 3.14; // we can not change the value once we assign it
// PI = 4.5 we can not do this here
console.log(PI);

let u;
console.log(u);

{
  let u = 5;
  //    let a = 10 we can not do this in a single block {}
  console.log(u);
}
{
  let a = 78;
  console.log(a);
}
// Data Types in JS
// NUmber
// sum = 45
// typeof sum (to know the data type)
// if x is a variable and the value is null its data type is object
let kk = BigInt("123");
let h = Symbol("Hello!");
console.log(kk);
console.log(typeof kk);
console.log(typeof h);

// Non Primitive 1) objects -> collection of values(key:value pair)
const student = {
  fullName: "Ifaz Alamgir",
  age: 22,
  cgpa: 8.2,
  isPass: true,
};
console.log(student);
//student["fullName"] to acess only name
console.log(student.age); // both are right

student["age"] = student["age"] + 1; // changing values
console.log(student.age);

//practice 1
const Product = {
  title: "CT Ball Pen",
  rating: 4,
  offer: 5,
  price: 270,
};
console.log(Product);
// "123" + 2 = "1232" or "ABCD" + 123 = "ABCD123"
const entries = Object.entries(Product);
console.log(entries);
const keys = Object.keys(Product);
console.log(keys);
const values = Object.values(Product);
console.log(values);
////////////////////////////////////////////////////////////////////////////////////////////////////
// practice 2
const profile = {
  userName: "Ifaz ALamgir",
  posts: 195,
  followers: 569000,
  following: 4,
  isFollow: false,
};
console.log(typeof profile["userName"]);

/////////////////////////////////////////////////////////////////////////////////////////////////////

//Operators

let a = 5;
let b = 3;

console.log("a =", a, "& b =", b);
console.log("a+b = ", a + b);
console.log("a-b = ", a - b);
console.log("a*b = ", a * b);
console.log("a/b = ", a / b);
console.log("a%b = ", a % b);
console.log("a**b = ", a ** b);
// a++ = a+1 a-- = a-1 (post increment)
// --a (pre increment)
//unary operator
a++;
console.log(a); // 6
console.log(++a); //7
console.log(a++); //7 (age print hbe erpor update, updt ei line ei hbe show korbe porer line theke)
console.log(a); //8 (eikhne new value ta ashbe)

a **= 4;
console.log(a);
// === -> equal to and type(number r string e proper ans de)
// !== -> not equal to and type
let d = 5;
let e = "5"; //auto converts it into number for (==)
console.log("d == e", d == e); // true
console.log("d === e", d === e); // false cz type is different
console.log("d !== e", d !== e); // True

// logical operators
//And = &&
//OR = ||
//Not = !

let k = 5;
let j = 3;
cond1 = k > j; // false
cond2 = k == j; // True
console.log("cond1 && cond2 =", cond1 && cond2); // True and False = False
console.log("cond1 || cond2 =", cond1 || cond2); // True or False = True
console.log("!(cond1) =", !cond1); //5>3 == True, since not so ans is False

// COndtional statement
let age = 18;
let mode = "dark";
let color;

// if (mode == "dark") {
//       color = "black";
// }
if (mode == "light") {
  color = "white";
} else {
  color = "Grey";
}
console.log(color);

// else if statement
if (mode == "light") {
  color = "white";
} else if (mode == "dark") {
  color = "Grey";
} else {
  color = "Orange";
}
console.log(color);

if (mode == "dark") console.log(mode); // jodi condtion er por ekta kaj thake shudu

// Ternary Operator
// a?b:c if a is satisfied then b is the ans, if not then c

let Age = 25;

let result = Age >= 18 ? "adult" : "not adult"; //the value is stored in result
Age >= 18 ? console.log("adult") : console.log("not adult");

// check switch statemen from mdn docs

// practice
// alert("Hello") //one time pop up
// prompt("Hello") / pop up but here we can also give an input

//let num = prompt("Enter a number: ") // taking input from an user
let num = 5; // follow above line for input

if (num % 5 === 0) {
  console.log(num, "is a multiple of 5");
} else {
  console.log(num, "is not a multiple of 5");
}

/////////////////////////////////////////////////////////////////////////////////////////////////////

//////////Topic 3////////
///// LOOPs and STRINGs /////////

for (let i = 1; i <= 5; i++) {
  console.log("Ifaz Alamgir");
}

for (let i = 1; i <= 5; i++) {
  console.log("i", i);
}
const arr = [10, 20, 30, 40, 50];
const arr2 = arr.map((elm) => elm * 2);
console.log(arr2);
arr.forEach((elm, idx) => {
  console.log("Element at index", idx, "is", elm);
});
//console.log("i",i) // i is undefined blocks er baire
// to avoid the error we have to define i again -> let er jnno

// for (let i = 1; i >= 0; i++){
//     console.log("i",i)
// }  -> infinte loop

var z = 1; // var nsi to use globally nothing special
while (z <= 5) {
  console.log("Heyy Bro");
  z++;
} // here if we give z = 6 then ekbaro run hbena

z = 6;
// do while loop -> ekbar cholbe j etar guarantee ase
do {
  console.log("ifazAlamgir");
  z++;
  console.log(z);
} while (z <= 5); // ";" end e dite hbe

// for of loop will be used for strings
let str1 = "BracUniversity";

for (let i of str1) {
  length++;
}
console.log(length);

// for-in loops for objects

const student = {
  name: "Ifaz Alamgir",
  id: 22241022,
  cgpa: 3.8,
  pass: true,
};
for (let i in student) {
  console.log(i, ":", student[i]);
}

for (let num = 0; num <= 100; num++) {
  if (num % 2 === 0) {
    console.log(num);
  }
}

// // practice problem
// let gameNum = 25;

// let userNum = prompt("Gues the game number: ");

// while (userNum != gameNum){
//     userNum = prompt("Wrong Number, guess again: ");
// }
// console.log("Congratulations, you have won the game")

/////////////////////////////////////////////////////////////////////////////////////////////////////

//++++++++++      Strings     ++++++++++++++=
// immutable (particular index ejai value change korte parbona)
// STRING MANIPULATIOn

let str = "Apna College";
lth = str.length; // length is a property not a method so no ()
console.log(str[1]); // p ans
str.concat(" is the best"); // joins two strings
console.log(str); // original str will remain same
str1 = str.includes("College"); // returns true if found else false
console.log(str1);
str2 = str.indexOf("a"); // returns the first index of a character
console.log(str2);
str3 = str.lastIndexOf("a"); // returns the last index of a character
console.log(str3);
str4 = str1.replace("Apna", "Our"); // replaces the first occurence
console.log(str4);
str5 = str4.replaceAll("e", "E"); // replaces all occurences
console.log(str5);
str6 = str.slice(0, 4); // extracts from start to end-1 index
console.log(str6);
str7 = str.split(" "); // splits the string into array based on the separator
console.log(str7);

// template literal special string
let sentence = `This is a template literal`; // back tigs `` 1 er pashe
console.log(sentence);

// benefit of template literal
let obj = {
  item: "pen",
  price: 10,
};
let output = `The cost of ${obj.item} is ${obj.price} taka`;
//  \n = next line
//  \t = tab space egula abr length e count hoina
console.log("If \nAlamgir"); // If erpoer line e Alamgir
console.log("If\tAlamgir"); // If      Alamgir

////// String methods
let str4 = "Ifazzz Boss";
str4.toUpperCase();
str4.toLowerCase();
str4.trim(); // removes white spaces
// str4.slice(start,end?)
str4.slice(0, 3); // ans is Ifa
//  end value is exclusive
// str4.concat(str5) // joins str5 with str4
// str4.replace(searchVal,newVal);
let str6 = "hello";
console.log(str.replace("h", "y")); // yello first time er shate check dibe jodi same character thake
console.log(str.replaceAll("h", "y")); // changes all h with y
// str4.charAt(idx)
console.log.apply(str4.charAt(0)); // I

let namee = "Ifaz ALamgir";
let username = +"@" + namee + namee.length;
console.log(username);

/////////////////////////////////////////////////////////////////////////////////////////////////////
