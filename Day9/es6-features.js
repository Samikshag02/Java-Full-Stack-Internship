
// 1. let and const

let course = "Java Full Stack";

const institute = "TechnoSignia";

console.log("Course:", course);

console.log("Institute:", institute);


// 2. Arrow Function

const add = (a, b) => a + b;

console.log("Addition:", add(10, 20));


// 3. Template Literals

const studentName = "Aditi";

console.log(`Welcome, ${studentName}!`);


// 4. Array Destructuring

const marks = [85, 90, 95];

const [java, javascript, database] = marks;

console.log("Java:", java);

console.log("JavaScript:", javascript);

console.log("Database:", database);


// 5. Object Destructuring

const student = {
    name: "Sneha",
    department: "CSE",
    score: 92
};

const { name, department, score } = student;

console.log(name, department, score);


// 6. Spread Operator

const array1 = [10, 20, 30];

const array2 = [40, 50];

const combined = [...array1, ...array2];

console.log("Combined Array:", combined);


// Object Spread

const updatedStudent = {
    ...student,
    score: 95
};

console.log("Updated Student:", updatedStudent);


// 7. Rest Operator

const calculateSum = (...numbers) => {

    return numbers.reduce(
        (sum, number) => sum + number, 0
    );

};

console.log(
    "Sum using Rest Operator:",
    calculateSum(10, 20, 30, 40)
);


// 8. Default Parameters

const greet = (name = "Student") => {

    console.log(`Hello, ${name}!`);

};

greet();

greet("Aditi");
