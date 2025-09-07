let num1 = prompt("Enter your first number:");
let num2 = prompt("Enter your second number:");

let sum = Number(num1) + Number(num2);
console.log("The sum is: " + sum);



let a = Number(prompt("Enter first number:"));
let b = Number(prompt("Enter second number:"));
let c = Number(prompt("Enter third number:"));

let total = a + b + c;
console.log("The sum of three numbers is: " + total);



let n1 = Number(prompt("Enter first number:"));
let n2 = Number(prompt("Enter second number:"));

let result = n1 + n2;
alert("The sum is: " + result);



let x = Number(prompt("Enter first number:"));
let y = Number(prompt("Enter second number:"));

console.log("Sum: " + (x + y));
console.log("Difference: " + (x - y));
console.log("Product: " + (x * y));
console.log("Quotient: " + (x / y));



let name = prompt("Enter your name:");
let nA = Number(prompt("Enter first number:"));
let nB = Number(prompt("Enter second number:"));

let sum2 = nA + nB;
alert("Hello " + name + ", the sum of " + nA + " and " + nB + " is " + sum2);



let val1 = parseInt(prompt("Enter first number:"));
let val2 = parseInt(prompt("Enter second number:"));

console.log("The sum is: " + (val1 + val2));



let nFirst = prompt("Enter first number:");
let nSecond = prompt("Enter second number:");

if (!isNaN(nFirst) && !isNaN(nSecond)) {
  let total = Number(nFirst) + Number(nSecond);
  console.log("The sum is: " + total);
} else {
  console.log("Error: Please enter valid numbers!");
}



let num = Number(prompt("Enter a number:"));
let result2 = num + 10;

console.log("Result after adding 10: " + result2);



let first = Number(prompt("Enter first number:"));
let second = Number(prompt("Enter second number:"));

let total2 = first + second;

if (total2 % 2 === 0) {
  console.log("The sum " + total2 + " is Even.");
} else {
  console.log("The sum " + total2 + " is Odd.");
}



let numOne = Number(prompt("Enter first number:"));
let operator = prompt("Enter any sign (+, -, *, /):");
let numTwo = Number(prompt("Enter second number:"));

let calcResult;

if (operator === "+") {
  calcResult = numOne + numTwo;
} else if (operator === "-") { 
  calcResult = numOne - numTwo;
} else if (operator === "*") {
  calcResult = numOne * numTwo;
} else if (operator === "/") {
  calcResult = numOne / numTwo;
} else {
  calcResult = "Invalid operator!";
}

alert("Result: " + calcResult);