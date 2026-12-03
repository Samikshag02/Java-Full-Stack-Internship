
// 1. Even or Odd Number

let n = 12;

if (n % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}

// 2. Largest of Three Numbers

let a = 10, b = 25, c = 15;

if (a >= b && a >= c) {
    console.log("Largest number:", a);
} else if (b >= c) {
    console.log("Largest number:", b);
} else {
    console.log("Largest number:", c);
}

// 3. Multiplication Table

console.log("Multiplication Table of 5:");

for (let i = 1; i <= 10; i++) {
    console.log(`5 x ${i} = ${5 * i}`);
}
