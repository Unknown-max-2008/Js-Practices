let number = 0;
let fizz = [];
let buzz = [];
let fizzbuzz = [];
let unDefined = [];

while (number < 30) {
    
    number += 1;
    
    if (number % 3 === 0 && number % 5 === 0) {
        fizzbuzz.push(number);
    }
    else if (number % 3 === 0) {
        fizz.push(number);
    }
    else if (number % 5 === 0) {
        buzz.push(number);
    }
    else {
        unDefined.push(number);
    }
}
console.log("Fizz: " + fizz);
console.log("Buzz: " + buzz);
console.log("Fizzbuzz: " + fizzbuzz);
console.log("Undefined: " + unDefined );


