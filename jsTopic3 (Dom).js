// Dom is a tree like structure
console.log("Hello")
// window --> it its browsers object and is automiatically created
console.log(window)
// alert("Hello") 
// DOM (Document Object MOdel)
// when a web page is loaded, the bowser creates a DOM of the pg
window.document
console.dir(window.document) // shows the properties of document (html code eikhne show kore)
console.log(window.document)
console.dir(document.body.childNodes[1])
console.dir(document.head)
//document.body.style.background = "green" (dynamic change if we use this in console)
// user jeshob change ante chai (html css e code e dhorbona egula



////  DOM Manipulation //////////////

// 1) Selecting with iD html e id dite parbo
let heading = document.getElementById("heading"); // h1
console.log(heading); // h1 print kore dbe html theke
console.dir(heading)

// 2) Selecting element by class name  (returns a html collection)
let header = document.getElementsByClassName("header") // elements hbe not element
console.log(header); // h4 print kore dbe html theke
console.dir(header)

// 3) Selecting with tags
let tags = document.getElementsByTagName("p")
console.dir(tags)


//  Query Selector ///

// 1) document.querySelector()
// returns first element matching with this tag
let elements = document.querySelector("p"); 
console.dir(elements); // p

// 2)document.querySelectorAll()
let element = document.querySelectorAll("p");
console.dir(element); // NodeList(2) duita pragraph
// returns all element nodes list

// class
let firstEl = document.querySelector(".myClass")
console.dir(firstEl)


//for id only querySelector can be used All ta hbena
let firstEle = document.querySelector("#myId")
console.dir(firstEle)   //h4


/////// Properties: VVVI

// tagName: returns tag for element nodes
console.log(firstEle.tagName) //H1
 
console.dir(document.body.firstChild);// div
console.log(document.querySelector("div")) //  <div>abcd</div>
console.log(document.querySelector("div").children) //empty list since no children
// update korar por ([object HTMLCollection(2)])
// text,comment,element node


//innerText and Attributes
let div = (document.querySelector("div"))
console.dir(div.innerText) //abcd efgh ijkl (text ta dbe)
// div.innerText = "smth" eibhabe change o korajai

let value = div.getAttribute("id");
console.log(value) // gives us id name
console.log(div.setAttribute("id","newId")) //Id - "newId"

let nam = div.getAttribute("name");
console.log(nam) // gives us id name
console.log(div.style)
div.style.backgroundColor = "green"; // color change
// div.style.visibility = "hidden"

//innerHtml
// console.dir(div.innerHtml) //html related info

//textContent : learn


// Element Insertion:
 
let elem = document.createElement("button")
elem.innerText = "click me"
console.log(elem)

let ddiv = (document.querySelector("div")) // div chara jekono tag dieo korte parbo jemon para ba heading
ddiv.append(elem) // adds at the end of the node
ddiv.prepend(elem) // start of the node
ddiv.before(elem) // before div
ddiv.after(elem) // div er por

let newHeading = document.createElement("h1");
newHeading.innerText = "Hi, This is Ifaz" 

document.querySelector("body").prepend(newHeading);
console.log(newHeading)


// Delete elemeents
let para = document.querySelector("p");
para.remove() // removes the nodes




///// Events ////////

// The change in the state of an object is an event
// search events MDA -> everything is available there
{/* <button onclick = 'console.log("button was clicked");alert("hello")'>click me</button> */}  //single click
{/* <button ondblclick = 'console.log("button was clicked two times");'>click me twice</button>  <!-- to double click--> */}
{/* <div onmouseover = 'console.log("you are inside div")'> this is my box </div> */}

// let newButton = document.querySelector("#btn1");

// newButton.onclick = (evt) => {    
//     console.log("button was clicked");
//     let a = 34;
//     a++;
//     console.log(a)
// }

// let box = document.querySelector("div");
// div.onmouseover = () =>{
//     console.log("You are inside div")
// };



// Event Object (special object has details about the venet)
// let newButton = document.querySelector("#btn1");

// newButton.onclick = (evt) => {
//     // console.log(evt)  // (e is an event here everything related to event)
//     // console.log(evt.type) 
//     //console.log(evt.target) 
//     //console.log(evt.clickX,evt.clickY) 


////////////////////////////////////////////////////////




// Event Listener (Better approach multiple work under same event)

//1) node.addEventListener(event,callback)

//2) node.removeEventListener(event,callback)

let bttn1 = document.querySelector("#btn1");
bttn1.addEventListener("click", () => {
    console.log("hello, this button was clicked by Handler 1");
});
bttn1.addEventListener("click", () => {
    console.log("hello, this button was clicked by handler 2");
});

bttn1.addEventListener("click", () => {
    console.log("hello, this button was clicked by handler 4");
});

const handler3 = () => {
    console.log("hello, this button was clicked by handler 3");
};
bttn1.addEventListener("click", handler3);
//remove (eirkm e remove hbena)
// bttn1.removeEventListener("click", () => {
//     console.log("hello, this button was clicked by handler 3");
// });
bttn1.removeEventListener("click",handler3); // memory te save kore remove korte hbe



