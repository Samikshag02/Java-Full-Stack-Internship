
// Create an Array

let marks = [85, 70, 90, 75];

console.log("Original Array:", marks.join(", "));

// 1. Access Array Element

console.log("First Element:", marks[0]);

// 2. Add Element

marks.push(80);

console.log("After Adding:", marks.join(", "));

// 3. Remove Last Element

marks.pop();

console.log("After Removing:", marks.join(", "));

// 4. Search Element

console.log("Contains 90:", marks.includes(90));

// 5. Sort Array

marks.sort((a, b) => a - b);

console.log("Sorted Array:", marks.join(", "));

// 6. Calculate Sum

let sum = marks.reduce((total, m) => total + m, 0);

console.log("Total Marks:", sum);

// 7. Calculate Average

let average = sum / marks.length;

console.log("Average Marks:", average);

// 8. Find Highest and Lowest Marks

console.log("Highest Marks:", Math.max(...marks));
console.log("Lowest Marks:", Math.min(...marks));

// 9. Array Length

console.log("Total Elements:", marks.length);
