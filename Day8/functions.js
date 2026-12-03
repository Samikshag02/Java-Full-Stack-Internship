
// Addition Function

function add(a, b) {
    return a + b;
}

// Subtraction Function

function subtract(a, b) {
    return a - b;
}

// Multiplication Function

function multiply(a, b) {
    return a * b;
}

// Division Function

function divide(a, b) {
    if (b === 0) {
        return "Cannot divide by zero";
    }
    return a / b;
}

// Calling Functions

let num1 = 20;
let num2 = 5;

console.log("First Number:", num1);
console.log("Second Number:", num2);

console.log("Addition:", add(num1, num2));
console.log("Subtraction:", subtract(num1, num2));
console.log("Multiplication:", multiply(num1, num2));
console.log("Division:", divide(num1, num2));
