
// 1. Factorial of a Number

let n = 5;
let factorial = 1;

for (let i = 1; i <= n; i++) {
    factorial = factorial * i;
}

console.log("Factorial of", n, ":", factorial);


// 2. Prime Number

let num = 17;
let isPrime = num >= 2;

for (let i = 2; i * i <= num; i++) {
    if (num % i === 0) {
        isPrime = false;
        break;
    }
}

if (isPrime) {
    console.log(num + " is a Prime Number");
} else {
    console.log(num + " is not a Prime Number");
}


// 3. Palindrome

let word = "madam";

let reversed = word.split("").reverse().join("");

console.log("Original Word:", word);
console.log("Reversed Word:", reversed);

if (word === reversed) {
    console.log("It is a Palindrome");
} else {
    console.log("It is not a Palindrome");
}


// 4. Fibonacci Series

let x = 0;
let y = 1;
let series = [];

for (let i = 0; i < 7; i++) {
    series.push(x);

    let next = x + y;
    x = y;
    y = next;
}

console.log("Fibonacci Series:", series.join(" "));
