// console.log("Hello Guysss....!");

// console.log(10 + 20);
// console.log(a)
// var a = 10
// var b = "10"
// var c = false
// var d = "hara"
// console.log(a)
// console.log(b)
// console.log(c)
// console.log(d);

// console.log("Multiply ", 2 * 3);
// console.log("Power ", 2 ** 3);

// if (a == b) {
//     console.log("hello");
// } else {
//     console.log("byee");
// }

// if (a === b) {
//     console.log("Hiiii");
// } else {
//     console.log("tata");
// }

// for (let index = 0; index < 10; index++) {
//     console.log(index);
// }

// var userinput = 4

// if ((userinput % 4 === 0 && userinput % 100 !== 0) || (userinput % 400 === 0)) {
//     console.log("hrreyyyyyyy leap year");
// } else {
//     console.log(" chee shitt");
// }

// var prime = 7;
// var isPrime = true;
// for (let i = 2; i < prime; i++) {
//     if (prime % i === 0) {
//         console.log("not prime");
//         isPrime = false;
//         break;
//     }      
// }
// if (isPrime) {
//     console.log("prime");
// }



// var data = [1, 2, 3, 4, 5, 6.3234, 7, 8, 9, "hello"];
// console.log(data);

// data.push(10); //value add at the end of the array
// console.log(data);

// data.pop(); //value remove at the end of the array
// console.log(data);

// data.shift();  //value remove at the start of the array
// console.log(data);

// data.unshift(10);  //value add at the start of the array
// console.log(data);

// var data1 = [1, 2, 3];

// var newdata = [...data, ...data1, 4, 5, 6]; //spread operator
// console.log(newdata);


//object
// var details = {
//     name: "harsh",
//     age: 22,
//     city: "delhi",
//     hobbies: ["coding", "gaming", "travelling"],
// }

// console.log(details["name"]);  //accessing value using key
// console.log(details.age);  //accessing value using dot notation



//json object
// var details1 = [
//     {
//         name: "harsh",
//         age: 22,
//         city: "delhi",
//     },
//     {
//         name: "rohit",
//         age: 25,
//         city: "mumbai",
//     },
// ]
// console.log(details1[0].name);  //accessing value from array of objects

// console.log(details1[1].city);  //accessing value from array of objects


//hoisting

console.log(a); //undefined due to hoisting
var a = 10;
console.log(a); //10

//console.log(b); //ReferenceError: Cannot access 'b' before initialization
let b = 20;
console.log(b); //20


//console.log(c); //ReferenceError: Cannot access 'c' before initialization
const c = 30;
console.log(c); //30


add(2, 3); //function call before declaration

function add(a, b) {
    console.log(a + b);
}



//functions


function add(a, b) {
    console.log(a + b);
}

const sub = function (a, b) {  //function expression
    console.log(a - b);
}

const mul = (a, b) => {  //arrow function
    console.log(a * b);
}

const div = (a, b) => a/b;  //arrow function with implicit return


add(5, 6); 
sub(10, 5);
mul(10, 5);
// div(10, 5);
console.log(div(10, 5));
