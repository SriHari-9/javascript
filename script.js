console.log("Hello Guysss....!");

console.log(10 + 20);
console.log(a)
var a = 10
var b = "10"
var c = false
var d = "hara"
console.log(a)
console.log(b)
console.log(c)
console.log(d);

console.log("Multiply ", 2 * 3);
console.log("Power ", 2 ** 3);

if (a == b) {
    console.log("hello");
} else {
    console.log("byee");
}

if (a === b) {
    console.log("Hiiii");
} else {
    console.log("tata");
}

for (let index = 0; index < 10; index++) {
    console.log(index);
}

var userinput = 4

if ((userinput % 4 === 0 && userinput % 100 !== 0) || (userinput % 400 === 0)) {
    console.log("hrreyyyyyyy leap year");
} else {
    console.log(" chee shitt");
}

var prime = 7;
var isPrime = true;
for (let i = 2; i < prime; i++) {
    if (prime % i === 0) {
        console.log("not prime");
        isPrime = false;
        break;
    }      
}
if (isPrime) {
    console.log("prime");
}
