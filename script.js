// // // console.log("Hello Guysss....!");

// // // console.log(10 + 20);
// // // console.log(a)
// // // var a = 10
// // // var b = "10"
// // // var c = false
// // // var d = "hara"
// // // console.log(a)
// // // console.log(b)
// // // console.log(c)
// // // console.log(d);

// // // console.log("Multiply ", 2 * 3);
// // // console.log("Power ", 2 ** 3);

// // // if (a == b) {
// // //     console.log("hello");
// // // } else {
// // //     console.log("byee");
// // // }

// // // if (a === b) {
// // //     console.log("Hiiii");
// // // } else {
// // //     console.log("tata");
// // // }

// // // for (let index = 0; index < 10; index++) {
// // //     console.log(index);
// // // }

// // // var userinput = 4

// // // if ((userinput % 4 === 0 && userinput % 100 !== 0) || (userinput % 400 === 0)) {
// // //     console.log("hrreyyyyyyy leap year");
// // // } else {
// // //     console.log(" chee shitt");
// // // }

// // // var prime = 7;
// // // var isPrime = true;
// // // for (let i = 2; i < prime; i++) {
// // //     if (prime % i === 0) {
// // //         console.log("not prime");
// // //         isPrime = false;
// // //         break;
// // //     }      
// // // }
// // // if (isPrime) {
// // //     console.log("prime");
// // // }



// // // var data = [1, 2, 3, 4, 5, 6.3234, 7, 8, 9, "hello"];
// // // console.log(data);

// // // data.push(10); //value add at the end of the array
// // // console.log(data);

// // // data.pop(); //value remove at the end of the array
// // // console.log(data);

// // // data.shift();  //value remove at the start of the array
// // // console.log(data);

// // // data.unshift(10);  //value add at the start of the array
// // // console.log(data);

// // // var data1 = [1, 2, 3];

// // // var newdata = [...data, ...data1, 4, 5, 6]; //spread operator
// // // console.log(newdata);


// // //object
// // // var details = {
// // //     name: "harsh",
// // //     age: 22,
// // //     city: "delhi",
// // //     hobbies: ["coding", "gaming", "travelling"],
// // // }

// // // console.log(details["name"]);  //accessing value using key
// // // console.log(details.age);  //accessing value using dot notation



// // //json object
// // // var details1 = [
// // //     {
// // //         name: "harsh",
// // //         age: 22,
// // //         city: "delhi",
// // //     },
// // //     {
// // //         name: "rohit",
// // //         age: 25,
// // //         city: "mumbai",
// // //     },
// // // ]
// // // console.log(details1[0].name);  //accessing value from array of objects

// // // console.log(details1[1].city);  //accessing value from array of objects


// // //hoisting

// // console.log(a); //undefined due to hoisting
// // var a = 10;  
// // console.log(a); //10

// // //console.log(b); //ReferenceError: Cannot access 'b' before initialization
// // let b = 20;
// // console.log(b); //20


// // //console.log(c); //ReferenceError: Cannot access 'c' before initialization
// // const c = 30;
// // console.log(c); //30


// // add(2, 3); //function call before declaration

// // function add(a, b) {
// //     console.log(a + b);
// // }



// // //functions


// // function add(a, b) {
// //     console.log(a + b);
// // }

// // const sub = function (a, b) {  //function expression
// //     console.log(a - b);
// // }

// // const mul = (a, b) => {  //arrow function
// //     console.log(a * b);
// // }

// // const div = (a, b) => a/b;  //arrow function with implicit return


// // add(5, 6); 
// // sub(10, 5);
// // mul(10, 5);
// // // div(10, 5);
// // console.log(div(10, 5));



// //DOM Manipulation
// let head = document.getElementsByTagName("h1");
// // console.log(head);

// console.log(head[0].innerText);  //accessing the text of the first h1 element
 

// let cls = document.getElementsByClassName("heading");
// // console.log(cls);

// // cls[0].innerText = "Hello Solar System";  //accessing the text of the first element with class "heading"

// cls[1].innerText = "Hello Milky Way";  //accessing the text of the second element with class "heading"


// let para = document.getElementById("para");
// para.innerHTML = "<i><b>lorem ipsum dolor sit amet, consectetur adipiscing elit. <u>Sed do eiusmod tempor</u>    incididunt ut labore et dolore magna aliqua.</b></i>";  //accessing the text of the element with id "para"



// const changeText = () => {
//     let head = document.getElementById("head");
//     head.innerHTML = "Bye World";
//     // document.getElementById("head").innerHTML = "Bye World"; 

//     head.style.backgroundColor = "yellow";  //changing the background color of the element with id "head"
//     head.style.color = "red";  //changing the text color of the element with id "head"
//     head.style.fontSize = "50px";  //changing the font size of the element with id "head"

//     head.style.border = "2px dotted black";  //adding border to the element with id "head"
//     head.style.padding = "10px";  //adding padding to the element with id "head"
//     head.style.marginRight = "500px";  //adding margin to the element with id "head"
// }


const changeText = () => {
    let head = document.getElementById("display");
    let clr = document.getElementById("color");
    var colors = [1, 2, 3, 4, 5, 6, 7, 8, 9, "a", "b", "c", "d", "e", "f"];
    var color = "#";
    for (var i = 0; i < 6; i++) {
        color += colors[Math.floor(Math.random() * colors.length)];
    }

    clr.innerHTML = color;
    head.style.backgroundColor = color;
}
