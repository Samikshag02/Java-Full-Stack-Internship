
const students = [
    { name: "Aditi", marks: 85 },
    { name: "Rahul", marks: 35 },
    { name: "Sneha", marks: 92 },
    { name: "Rohan", marks: 70 },
    { name: "Priya", marks: 88 }
];

// 1. map() - Transform Array Elements

const names = students.map(student => student.name);

console.log("Student Names:", names.join(", "));


// 2. filter() - Select Matching Elements

const passed = students.filter(
    student => student.marks >= 40
);

console.log("Passed Students:", passed);


// 3. reduce() - Calculate Total Marks

const total = students.reduce(
    (sum, student) => sum + student.marks, 0
);

console.log("Total Marks:", total);


// 4. Calculate Average Marks

const average = total / students.length;

console.log("Average Marks:", average);


// 5. Search Student

const searchName = "Sneha";

const result = students.find(
    student => student.name.toLowerCase() ===
        searchName.toLowerCase()
);

console.log("Search Result:", result);


// 6. Filter Students with Marks Above 80

const toppers = students.filter(
    student => student.marks > 80
);

console.log("Students Above 80 Marks:", toppers);
