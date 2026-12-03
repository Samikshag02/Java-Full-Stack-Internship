
// Create Student Object

const student = {
    name: "Aditi",
    rollNo: 101,
    marks: 85
};

// 1. Display Student Details

console.log("Original Student Details:");

console.log("Name:", student.name);
console.log("Roll Number:", student["rollNo"]);
console.log("Marks:", student.marks);

// 2. Update Object Property

student.marks = 90;

// 3. Add New Properties

student.department = "CSE";
student.year = "Third Year";

// 4. Display Updated Details

console.log("\nUpdated Student Details:");

console.log("Name:", student.name);
console.log("Roll Number:", student.rollNo);
console.log("Marks:", student.marks);
console.log("Department:", student.department);
console.log("Year:", student.year);

// 5. Access All Object Properties

console.log("\nAll Object Properties:");

for (let key in student) {
    console.log(key + ": " + student[key]);
}
