let marks = [97, 82, 75, 64, 36];
console.log(marks); //  [97, 82, 75, 64, 36]
console.log(marks.length);
// type of marks is object not array (key: value pair)
marks[0] = 66
console.log(marks) // [66, 82, 75, 64, 36]

// looping over an array
// for in (for i in range)
for (let idx=0; idx<=marks.length; idx++) {
    console.log(marks[idx]);
}
//for of loop (for i in list)
for (let el of marks){
    console.log(el)
}

let cities = ["dhaka","ctg","rjs","syl","Com","rang"]

for (let city of cities) {
    console.log(city.toUpperCase());
}
// finding avg
let grades = [71, 82, 75, 64, 41];
let sum = 0

for (let i of grades){
     sum += i
}

let avg = sum/grades.length
console.log(`Avg ${avg}`)

/// practice
let items  = [250,645,300,900,50];
let idx = 0;

for (let i of items){

    discount = i/10
    items[idx] = i - discount
    idx++
}
console.log(`New Price ${items}`)

////////////////// Array Methods //////////////////////////////\


//push(): add to end
//pop(): delete from end and return
//toString(): converts array to string
//concat(): joins multiple arrays n returns the result
//unshift(): add to start
//shift(): delete from start and return
//slice(): returns a piece of the array -> (slice(starIdx.endIdx))
//splice(): change original array(add, remove,replace) 

let foodItems = ["Potato","Apple","Litchi","Tomato"];
console.log(`Food items: ${foodItems}`);
foodItems.push("Chips") // Food items: Potato,Apple,Litchi,Tomato,Chips
console.log(`Food items: ${foodItems}`)

let foodd = foodItems.pop();
console.log(`Food items: ${foodItems}`) // Food items: Potato,Apple,Litchi,Tomato
console.log(`popped food: ${foodd}`) // popped food: Chips
console.log(foodItems); // array ['Potato', 'Apple', 'Litchi', 'Tomato']
console.log(foodItems.toString()); // array converted to stirng -> Potato,Apple,Litchi,Tomato

let grdeSheet = [97, 87, 71, 91, 54];
console.log(grdeSheet.toString())

let marvel = ['Thor','spiderman','ironman'];
let dc_heros = ["superman","batman"];
let heros = marvel.concat(dc_heros);
console.log(`All heros: ${heros}`); //All heros Thor,spiderman,ironman,superman,batman

console.log(heros.slice(1,3)); //['spiderman', 'ironman']

let array = [14,42,33,43,25,76,77,98] //eikhne 1 theke start and 3 mani 1 er por(including 1) aro 3 ta 
console.log(array.splice(1,3,22,33)); // value delete hoijabee oita chaile  
console.log(array)                    // replace o korte  parbo na o korte parbo
//[14, 22, 33, 25, 76, 77, 98]      // 

// different work of splice ::

// 1) Add element: 
//   array.splice(1,0,101);

// 2) Delete element:
//    array.splice(3,1)

// 3) replace element:
//    array.spkice(3,1,101)

//4) slicing element:
//   arr.splice(4) ans -> [25,76,77,98] (delete and return)
// main arr becomes [14,42,33,43]





///////////// Functions ///////////////////////

function myFunction(m,n) {
     
    msg = m+n;
    console.log(msg);
    return msg;
}
myFunction("I love JS");

// Arrow functions (we can store the funciton)
// function variable

// sum function
const arrowSum = (a,b) => { // this arrowSum will become function
       console.log(a+b);
}
arrowSum(5,6)

let arrowMultiply = (a,b) => {
    console.log(a*b);
}
arrowMultiply(5,6)

// here arrowSum and miltply are just variables carrying some functions
arrowMultiply = 5 // etao korte pari chaile
console.log(arrowMultiply) // 5

// pratice
function countVowels(char){
     let count = 0
     for (let i of char){
        if (i === "a" || i === "e" || i === "i" || i === "o" || i === "u"){
             count++
        }
     } return count
}
let total = countVowels("Serious")
console.log(total)



/////// for each loop in Arrays /////
// method (Higher order method)


// a callback function (passed as an arguement to another function)
//Callback function helps to execute for each element in the array
// its  a function passed as an argument ot another function
// we cam use 3 paramters in a callback function  and this are optional(val,idx,array)

let arr = ["pune","delhi",'rajshahi'];
arr.forEach((val,idx) =>{ // we pass it in the form of an aroow function
    console.log((val.toUpperCase()),idx);
}); // val is value at each index 
    
// function abc(){
//     console.log()
// }
// function myFunc(num){
//     return abc
// }

// printing square
arr = [9,8,10,6,7];
arr.forEach((ele) => {
    console.log(ele**2)
});


// Importsnt Array MEthods

//1) Map method : creates a new array with results of
                //  some operation
  // used when we need to create a new array
arr.map((val) => {
    console.log(val)
})

// creatin a new array with map
let newArr = arr.map((val) => {
     return val*2     
});
console.log("Old",arr)
console.log("New Arr using map",newArr)

//2) Filter method : Creates a new arr of elements that give true 
                   // for a condition/filter

let arrayNew = arr.filter((val) => {
    return val%2 === 0;
})
console.log("New Arr using filter methods",arrayNew)


// 3) reduce method: reduces the array to a single value
// to calculate sum or avg or max element

const output = arr.reduce((res,curr) =>{
     return res+curr
}); // res is previous value
    // for first time res is 6 and curr is 7
console.log(`USing reduce methods for sum: ${output}`) // 40


// finding the max elemetn
const largest = arr.reduce((prev, curr) => {
    return prev > curr ? prev : curr;
}); // prev is previous value
   // for first time res is 6 and curr is 7
console.log(`USing reduce methods for largest element: ${largest}`) // 10

// to find the factorial of first n eleemtns
// first we take an input from an User
// then we add them in an array
// for (let i = 1;i<=n;i++){
//      arr[i-1] = i
// };
