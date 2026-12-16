-- Day 13: Database Fundamentals
-- Project: Student Management Database
-- Author: Samiksha Vinod Gaikwad


-- 1. Create Database

CREATE DATABASE IF NOT EXISTS student_management;

USE student_management;


-- 2. Create Courses Table

CREATE TABLE courses (
    course_id INT AUTO_INCREMENT PRIMARY KEY,
    course_name VARCHAR(100) NOT NULL,
    duration_months INT,
    fees DECIMAL(10,2)
);


-- 3. Create Students Table

CREATE TABLE students (
    student_id INT AUTO_INCREMENT PRIMARY KEY,
    student_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(15),
    admission_date DATE,
    course_id INT NOT NULL,

    FOREIGN KEY (course_id)
        REFERENCES courses(course_id)
);


-- 4. Insert Course Records

INSERT INTO courses
(course_name, duration_months, fees)
VALUES
('Computer Science', 48, 120000.00),
('Information Technology', 48, 110000.00),
('Mechanical Engineering', 48, 100000.00),
('Civil Engineering', 48, 95000.00),
('Electronics Engineering', 48, 105000.00);


-- 5. Insert Student Records

INSERT INTO students
(student_name, email, phone, admission_date, course_id)
VALUES
('Aditi Patil', 'aditi@example.com', '0000000001', '2026-07-10', 1),
('Rahul Sharma', 'rahul@example.com', '0000000002', '2026-07-11', 2),
('Sneha Jadhav', 'sneha@example.com', '0000000003', '2026-07-12', 1),
('Rohan Deshmukh', 'rohan@example.com', '0000000004', '2026-07-13', 5),
('Priya Shinde', 'priya@example.com', '0000000005', '2026-07-14', 2),
('Arjun Mehta', 'arjun@example.com', '0000000006', '2026-07-15', 3),
('Neha Kulkarni', 'neha@example.com', '0000000007', '2026-07-16', 4),
('Om Joshi', 'om@example.com', '0000000008', '2026-07-17', 1),
('Anjali Pawar', 'anjali@example.com', '0000000009', '2026-07-18', 5),
('Karan Desai', 'karan@example.com', '0000000010', '2026-07-19', 3);


-- 6. Display Available Databases

SHOW DATABASES;


-- 7. Display Tables

SHOW TABLES;


-- 8. Display Table Structures

DESC courses;

DESC students;


-- 9. Display Course Records

SELECT * FROM courses;


-- 10. Display Student Records

SELECT * FROM students;


-- 11. Display Student Details with Course Names

SELECT
    students.student_id,
    students.student_name,
    students.email,
    courses.course_name
FROM students
INNER JOIN courses
ON students.course_id = courses.course_id;


-- 12. Display Total Number of Students

SELECT COUNT(*) AS total_students
FROM students;


-- 13. Display Total Number of Courses

SELECT COUNT(*) AS total_courses
FROM courses;