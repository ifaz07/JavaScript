const student = {
    name: "Ifaz Alamgir",
    Id: 22241022,
    marks: 100,
    printMarks: function() {
        console.log("Marks:",this.marks) // self in python
    },                                        
};                                        
                                        
// arr is an object inside javaScript
                                        
const employee = {
    calcTax() {                                        
        console.log("Tax is high");
    },                                        
    // calcTax2: function() {  it is also correct
    //     console.log("Tax is Low");
    // },                                        
};                                                 
                                                        
const karanArjun = {                                        
    salary: 50000,                                        
}                                                                     
karanArjun.__proto__ = employee;           
karanArjun.calcTax();                

///////   Class and Objects ////////////
                                        
                                        
// 1)                                        
class ToyotaCar {                                        
                                                             
    constructor(brand,mileage) {                                       
        this.brand = brand                                       
        this.mileage = mileage                                        
        console.log("Creating New Object");
    }

    start() {
        console.log("start")
    }
    stop() {
        console.log("Stop")
    }
}

let fortuner = new ToyotaCar("fortuner",10);
let lexus = new ToyotaCar("Lexus",25);
console.log(fortuner);
console.log(lexus);


// 2) inheritance

class Parent {
    hello(){
        console.log("Hello");
    }
}

class Child extends Parent {};
let obj = new Child();


// example
                                        
class Person {
    constructor(name) {
        this.species = "Homo Sapiens";
        this.name = name
    }
    eat() {
        console.log("Eat");
    }
    sleep() {
        console.log("Sleep");
    }
}
                                                     
class Engineer extends Person{
                                                      
    constructor(name,branch) {
        super(name); //to invoke parent class constructor
        this.branch = branch;
    }
    work() {
        super.eat()
        console.log("Build Smth")
    }
}

let bro = new Engineer("Ifaz","Chemical Engineer ");
