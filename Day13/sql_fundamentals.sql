CREATE DATABASE IF NOT EXISTS student_management_day14;

USE student_management_day14;
SELECT DATABASE();
USE student_management_day14;

CREATE TABLE courses (
    course_id INT AUTO_INCREMENT PRIMARY KEY,
    course_name VARCHAR(100) NOT NULL,
    duration_months INT NOT NULL,
    fees DECIMAL(10,2) CHECK (fees >= 0)
);

CREATE TABLE students (
    student_id INT AUTO_INCREMENT PRIMARY KEY,
    student_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(15),
    age INT CHECK (age >= 18),
    city VARCHAR(50),
    marks INT CHECK (marks BETWEEN 0 AND 100),
    course_id INT NOT NULL,

    FOREIGN KEY (course_id)
        REFERENCES courses(course_id)
);

INSERT INTO courses
(course_name, duration_months, fees)
VALUES
('Computer Science', 48, 120000),
('Information Technology', 48, 110000),
('Mechanical Engineering', 48, 100000),
('Civil Engineering', 48, 95000),
('Electronics Engineering', 48, 105000);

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

SELECT * FROM students;
SELECT * FROM courses;

SELECT student_name, city, marks
FROM students;

SELECT * FROM students
WHERE city = 'Nagpur';

SELECT student_name, marks
FROM students
WHERE marks > 80;

SELECT student_name, age
FROM students
WHERE age >= 21;

SELECT student_name, city, marks
FROM students
WHERE city = 'Nagpur' AND marks > 85;

SELECT * FROM students
WHERE city = 'Pune' OR city = 'Mumbai';

SELECT student_name, marks
FROM students
WHERE marks BETWEEN 75 AND 85;

SELECT * FROM students
WHERE student_name LIKE 'A%';

SELECT * FROM students
WHERE city IN ('Pune', 'Nagpur');

SELECT DISTINCT city
FROM students;

SELECT student_name, marks
FROM students
ORDER BY student_name ASC;

SELECT student_name, marks
FROM students
ORDER BY marks DESC;

SELECT * FROM students
ORDER BY student_id ASC
LIMIT 5;

SELECT student_name, marks
FROM students
ORDER BY marks DESC
LIMIT 3;

UPDATE students
SET marks = 95
WHERE student_id = 1;

SELECT student_name, marks
FROM students
WHERE student_id = 1;

UPDATE students
SET city = 'Nagpur'
WHERE student_id = 2;

UPDATE students
SET age = 22,
    marks = 85
WHERE student_id = 6;

SELECT * FROM students
WHERE student_id = 10;

DELETE FROM students
WHERE student_id = 10;

SELECT * FROM students;

SELECT COUNT(*) AS total_students
FROM students;

ALTER TABLE students
ADD COLUMN admission_date DATE;

ALTER TABLE students
MODIFY COLUMN city VARCHAR(100);

ALTER TABLE students
RENAME COLUMN admission_date TO joining_date;

ALTER TABLE students
DROP COLUMN joining_date;

DESC students;

CREATE TABLE practice_table (
    id INT PRIMARY KEY,
    name VARCHAR(50)
);

INSERT INTO practice_table
VALUES (1, 'Test Record');

SELECT * FROM practice_table;

DROP TABLE practice_table;

SHOW TABLES;