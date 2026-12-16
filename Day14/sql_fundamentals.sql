-- TECHNOSIGNIA INTERNSHIP 2026
-- Day 14 - SQL Fundamentals
-- Student Management Database
-- Author: Samiksha Vinod Gaikwad

-- Create Database
CREATE DATABASE IF NOT EXISTS student_management_day14;

USE student_management_day14;

-- Create Courses Table
CREATE TABLE courses (
    course_id INT AUTO_INCREMENT PRIMARY KEY,
    course_name VARCHAR(100) NOT NULL,
    duration_months INT NOT NULL,
    fees DECIMAL(10,2) CHECK (fees >= 0)
);

-- Create Students Table
CREATE TABLE students (
    student_id INT AUTO_INCREMENT PRIMARY KEY,
    student_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(15),
    age INT CHECK (age >= 18),
    city VARCHAR(50),
    marks INT CHECK (marks BETWEEN 0 AND 100),
    course_id INT NOT NULL,
    FOREIGN KEY (course_id) REFERENCES courses(course_id)
);

-- Insert Course Records
INSERT INTO courses (course_name, duration_months, fees)
VALUES
('Computer Science', 48, 120000),
('Information Technology', 48, 110000),
('Mechanical Engineering', 48, 100000),
('Civil Engineering', 48, 95000),
('Electronics Engineering', 48, 105000);

-- Insert Sample Student Records
INSERT INTO students
(student_name, email, phone, age, city, marks, course_id)
VALUES
('Aditi Patil', 'aditi@example.com', '0000000001', 21, 'Pune', 85, 1),
('Rahul Sharma', 'rahul@example.com', '0000000002', 22, 'Mumbai', 78, 2),
('Sneha Jadhav', 'sneha@example.com', '0000000003', 21, 'Nagpur', 92, 1),
('Rohan Deshmukh', 'rohan@example.com', '0000000004', 20, 'Pune', 81, 5),
('Priya Shinde', 'priya@example.com', '0000000005', 22, 'Nagpur', 88, 2),
('Arjun Mehta', 'arjun@example.com', '0000000006', 21, 'Mumbai', 75, 3),
('Neha Kulkarni', 'neha@example.com', '0000000007', 20, 'Nashik', 82, 4),
('Om Joshi', 'om@example.com', '0000000008', 21, 'Pune', 79, 1),
('Anjali Pawar', 'anjali@example.com', '0000000009', 22, 'Nagpur', 90, 5),
('Karan Desai', 'karan@example.com', '0000000010', 20, 'Mumbai', 68, 3);


-- =========================================
-- SELECT OPERATIONS
-- =========================================

-- 1. Display all student records
SELECT * FROM students;

-- 2. Display all course records
SELECT * FROM courses;

-- 3. Display selected columns
SELECT student_name, city, marks
FROM students;


-- =========================================
-- FILTERING RECORDS
-- =========================================

-- 4. Display students from Nagpur
SELECT * FROM students
WHERE city = 'Nagpur';

-- 5. Display students scoring above 80 marks
SELECT student_name, marks
FROM students
WHERE marks > 80;

-- 6. Display students aged 21 or above
SELECT student_name, age
FROM students
WHERE age >= 21;

-- 7. AND Operator
SELECT student_name, city, marks
FROM students
WHERE city = 'Nagpur' AND marks > 85;

-- 8. OR Operator
SELECT * FROM students
WHERE city = 'Pune' OR city = 'Mumbai';

-- 9. BETWEEN Operator
SELECT student_name, marks
FROM students
WHERE marks BETWEEN 75 AND 85;

-- 10. LIKE Operator
SELECT * FROM students
WHERE student_name LIKE 'A%';

-- 11. IN Operator
SELECT * FROM students
WHERE city IN ('Pune', 'Nagpur');

-- 12. DISTINCT Keyword
SELECT DISTINCT city
FROM students;


-- =========================================
-- ORDER BY AND LIMIT
-- =========================================

-- 13. Sort student names in ascending order
SELECT student_name, marks
FROM students
ORDER BY student_name ASC;

-- 14. Sort marks in descending order
SELECT student_name, marks
FROM students
ORDER BY marks DESC;

-- 15. Display first five students
SELECT * FROM students
ORDER BY student_id ASC
LIMIT 5;

-- 16. Display top three students
SELECT student_name, marks
FROM students
ORDER BY marks DESC
LIMIT 3;


-- =========================================
-- UPDATE OPERATIONS
-- =========================================

-- 17. Update student marks
UPDATE students
SET marks = 95
WHERE student_id = 1;

SELECT student_name, marks
FROM students
WHERE student_id = 1;

-- 18. Update student city
UPDATE students
SET city = 'Nagpur'
WHERE student_id = 2;

-- 19. Update multiple columns
UPDATE students
SET age = 22, marks = 85
WHERE student_id = 6;


-- =========================================
-- DELETE OPERATION
-- =========================================

-- 20. Delete a specific student record
SELECT * FROM students
WHERE student_id = 10;

DELETE FROM students
WHERE student_id = 10;

-- Display remaining records
SELECT * FROM students;

-- Count remaining students
SELECT COUNT(*) AS total_students
FROM students;


-- =========================================
-- ALTER TABLE OPERATIONS
-- =========================================

-- 21. Add a new column
ALTER TABLE students
ADD COLUMN admission_date DATE;

-- 22. Modify an existing column
ALTER TABLE students
MODIFY COLUMN city VARCHAR(100);

-- 23. Rename a column
ALTER TABLE students
RENAME COLUMN admission_date TO joining_date;

-- 24. Drop a column
ALTER TABLE students
DROP COLUMN joining_date;

-- Display table structure
DESC students;


-- =========================================
-- CREATE AND DROP OPERATIONS
-- =========================================

-- 25. Create a temporary practice table
CREATE TABLE practice_table (
    id INT PRIMARY KEY,
    name VARCHAR(50)
);

INSERT INTO practice_table
VALUES (1, 'Test Record');

SELECT * FROM practice_table;

-- 26. Drop the practice table
DROP TABLE practice_table;


-- =========================================
-- FINAL VERIFICATION
-- =========================================

-- Display available tables
SHOW TABLES;

-- Display total students
SELECT COUNT(*) AS total_students
FROM students;

-- Display total courses
SELECT COUNT(*) AS total_courses
FROM courses;

-- Display final student records
SELECT * FROM students;

-- Display final course records
SELECT * FROM courses;