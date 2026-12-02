
# Day 3 - Object-Oriented Programming (OOP)

## Objective

To understand object-oriented programming concepts
in Java and implement them through practical programs
and a console-based Student Management Application.

## Technologies Used

- Java
- Java Development Kit (JDK)
- Visual Studio Code

## Programs Implemented

| Sr. No. | Program | Filename |
|---|---|---|
| 1 | Student and Employee Classes | OOPDemo.java |
| 2 | Student Management Application | StudentManagement.java |

## Task 1 - Student and Employee Classes

This program demonstrates object-oriented programming
concepts using Person, Student and Employee classes.

### Concepts Implemented

- Classes and Objects
- Constructors
- Inheritance
- Encapsulation
- Abstraction
- Polymorphism
- Method Overriding
- Getter and Setter Methods
- Access Modifiers
- Super and This Keywords

### Sample Output

    Student Details
    Name: Aditi Patil
    Age: 21
    Roll Number: 101
    Marks: 92.5

    Employee Details
    Name: Rahul Sharma
    Age: 28
    Employee ID: 1001
    Salary: 45000.0

## Task 2 - Student Management Application

A console-based, menu-driven Java application
developed to manage student academic records
using classes, objects and ArrayList.

### Application Features

1. Add new student records.
2. Display all student records.
3. Search student by roll number.
4. Update student marks.
5. Delete student records.
6. Exit the application.
7. Prevent duplicate roll numbers.
8. Validate marks between 0 and 100.

### Concepts Implemented

- Classes and Objects
- Encapsulation
- Constructors
- Methods
- ArrayList
- Scanner Class
- Switch Statement
- Do-While Loop
- Enhanced For Loop
- CRUD Operations

### Sample Output

    ===== STUDENT MANAGEMENT SYSTEM =====

    1. Add Student
    2. Display All Students
    3. Search Student
    4. Update Student Marks
    5. Delete Student
    6. Exit

    Enter your choice: 1
    Enter Roll Number: 101
    Enter Student Name: Aditi Patil
    Enter Marks: 85

    Student added successfully!

## How to Run

Both Java programs belong to the Day3 package.

Open the terminal in the main internship folder.

### Program 1 - OOP Demo

Compile:

    javac Day3/OOPDemo.java

Execute:

    java Day3.OOPDemo

### Program 2 - Student Management Application

Compile:

    javac Day3/StudentManagement.java

Execute:

    java Day3.StudentManagement

## Limitations

- Student records are stored temporarily in ArrayList.
- Records are lost when the application is closed.
- The application requires valid numeric inputs.
- No database connectivity is implemented.

## Learning Outcome

- Understood the fundamental principles of OOP.
- Implemented inheritance and method overriding.
- Learned to protect data using encapsulation.
- Understood abstraction and polymorphism.
- Performed CRUD operations using ArrayList.
- Developed a menu-driven Java application.

## Conclusion

Implemented object-oriented programming concepts
through Student and Employee classes and developed
a console-based Student Management Application
to understand the practical applications of OOP.
