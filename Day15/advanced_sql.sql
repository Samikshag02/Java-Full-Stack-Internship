-- TECHNOSIGNIA INTERNSHIP 2026
-- Java Full Stack Development
-- Day 15 - Advanced SQL
-- Author: Samiksha Vinod Gaikwad

-- Use existing Day 14 database
USE student_management_day14;

SHOW TABLES;

SELECT * FROM students;
SELECT * FROM courses;


-- =========================================
-- 1. AGGREGATE FUNCTIONS
-- =========================================

-- Count total students
SELECT COUNT(*) AS total_students
FROM students;

-- Count total courses
SELECT COUNT(*) AS total_courses
FROM courses;

-- Calculate total marks
SELECT SUM(marks) AS total_marks
FROM students;

-- Calculate total course fees
SELECT SUM(fees) AS total_course_fees
FROM courses;

-- Calculate average marks
SELECT ROUND(AVG(marks), 2) AS average_marks
FROM students;

-- Find minimum marks
SELECT MIN(marks) AS minimum_marks
FROM students;

-- Find maximum marks
SELECT MAX(marks) AS maximum_marks
FROM students;

-- Combine aggregate functions
SELECT
    COUNT(*) AS total_students,
    SUM(marks) AS total_marks,
    ROUND(AVG(marks), 2) AS average_marks,
    MIN(marks) AS minimum_marks,
    MAX(marks) AS maximum_marks
FROM students;


-- =========================================
-- 2. GROUP BY AND HAVING
-- =========================================

-- Count students in each city
SELECT city, COUNT(*) AS total_students
FROM students
GROUP BY city;

-- Calculate average marks by city
SELECT city, ROUND(AVG(marks), 2) AS average_marks
FROM students
GROUP BY city;

-- Count students enrolled in each course
SELECT course_id, COUNT(*) AS total_students
FROM students
GROUP BY course_id;

-- Find highest and lowest marks in each city
SELECT city,
       MAX(marks) AS highest_marks,
       MIN(marks) AS lowest_marks
FROM students
GROUP BY city;

-- Display cities having more than two students
SELECT city, COUNT(*) AS total_students
FROM students
GROUP BY city
HAVING COUNT(*) > 2;

-- Display courses having average marks above 85
SELECT course_id,
       ROUND(AVG(marks), 2) AS average_marks
FROM students
GROUP BY course_id
HAVING AVG(marks) > 85;

-- Combine WHERE, GROUP BY, HAVING and ORDER BY
SELECT city, COUNT(*) AS total_students
FROM students
WHERE marks >= 80
GROUP BY city
HAVING COUNT(*) >= 2
ORDER BY total_students DESC;


-- =========================================
-- 3. SQL JOINS
-- =========================================

-- INNER JOIN
SELECT
    s.student_id,
    s.student_name,
    s.city,
    c.course_name,
    c.fees
FROM students s
INNER JOIN courses c
ON s.course_id = c.course_id;

-- LEFT JOIN
SELECT
    s.student_name,
    c.course_name,
    c.duration_months
FROM students s
LEFT JOIN courses c
ON s.course_id = c.course_id;

-- RIGHT JOIN
SELECT
    s.student_name,
    c.course_name,
    c.fees
FROM students s
RIGHT JOIN courses c
ON s.course_id = c.course_id;

-- CROSS JOIN
SELECT
    s.student_name,
    c.course_name
FROM students s
CROSS JOIN courses c;

-- JOIN with WHERE
SELECT
    s.student_name,
    s.marks,
    c.course_name
FROM students s
INNER JOIN courses c
ON s.course_id = c.course_id
WHERE c.course_name = 'Computer Science';

-- JOIN with GROUP BY
SELECT
    c.course_name,
    COUNT(s.student_id) AS total_students
FROM courses c
LEFT JOIN students s
ON c.course_id = s.course_id
GROUP BY c.course_id, c.course_name;

-- JOIN with ORDER BY
SELECT
    s.student_name,
    c.course_name,
    s.marks
FROM students s
INNER JOIN courses c
ON s.course_id = c.course_id
ORDER BY s.marks DESC;


-- =========================================
-- 4. SUBQUERIES
-- =========================================

-- Students scoring above average marks
SELECT student_name, marks
FROM students
WHERE marks > (
    SELECT AVG(marks)
    FROM students
);

-- Student with highest marks
SELECT student_name, marks
FROM students
WHERE marks = (
    SELECT MAX(marks)
    FROM students
);

-- Student with lowest marks
SELECT student_name, marks
FROM students
WHERE marks = (
    SELECT MIN(marks)
    FROM students
);

-- Students enrolled in Computer Science
SELECT student_name, course_id
FROM students
WHERE course_id = (
    SELECT course_id
    FROM courses
    WHERE course_name = 'Computer Science'
);

-- Students enrolled in courses costing above 100000
SELECT student_name, course_id
FROM students
WHERE course_id IN (
    SELECT course_id
    FROM courses
    WHERE fees > 100000
);

-- Find courses having enrolled students
SELECT course_name
FROM courses c
WHERE EXISTS (
    SELECT 1
    FROM students s
    WHERE s.course_id = c.course_id
);

-- Correlated subquery
-- Students scoring above their course average
SELECT student_name, course_id, marks
FROM students s
WHERE marks > (
    SELECT AVG(marks)
    FROM students
    WHERE course_id = s.course_id
);

-- Nested subquery
-- Find second-highest distinct marks
SELECT student_name, marks
FROM students
WHERE marks = (
    SELECT MAX(marks)
    FROM students
    WHERE marks < (
        SELECT MAX(marks)
        FROM students
    )
);


-- =========================================
-- 5. RELATIONSHIPS BETWEEN TABLES
-- =========================================

-- One-to-Many Relationship
-- One course can have multiple students.
-- Each student is assigned to one course.

-- Primary Key: courses.course_id
-- Foreign Key: students.course_id

-- Display table structures
DESC courses;

DESC students;

-- Verify primary and foreign key constraints
SHOW CREATE TABLE students;


-- =========================================
-- 6. SQL INDEXES
-- =========================================

-- Display existing indexes
SHOW INDEX FROM students;

-- Create index on student name
CREATE INDEX idx_student_name
ON students(student_name);

-- Create index on city
CREATE INDEX idx_city
ON students(city);

-- Verify created indexes
SHOW INDEX FROM students;

-- Search records using indexed column
SELECT * FROM students
WHERE city = 'Nagpur';

-- Analyse query execution
EXPLAIN SELECT * FROM students
WHERE city = 'Nagpur';

-- Remove city index
DROP INDEX idx_city ON students;

-- Verify remaining indexes
SHOW INDEX FROM students;


-- =========================================
-- 7. NORMALIZATION AND DUPLICATE DATA
-- =========================================

-- Identify duplicate student names
SELECT student_name, COUNT(*) AS total
FROM students
GROUP BY student_name
HAVING COUNT(*) > 1;

-- Identify duplicate email addresses
SELECT email, COUNT(*) AS total
FROM students
GROUP BY email
HAVING COUNT(*) > 1;

-- Identify duplicate course names
SELECT course_name, COUNT(*) AS total
FROM courses
GROUP BY course_name
HAVING COUNT(*) > 1;

-- Display unique cities
SELECT DISTINCT city
FROM students;

-- Review database structure
SHOW CREATE TABLE students;

SHOW CREATE TABLE courses;

-- Normalization Fundamentals
-- 1NF: Each field contains a single atomic value.
-- 2NF: Eliminates partial dependencies.
-- 3NF: Eliminates transitive dependencies
--      of non-key attributes on keys.
-- Student and course details are stored separately
-- to reduce data redundancy.


-- =========================================
-- 8. FINAL VERIFICATION
-- =========================================

-- Display available tables
SHOW TABLES;

-- Display all student records
SELECT * FROM students;

-- Display all course records
SELECT * FROM courses;

-- Display total students
SELECT COUNT(*) AS total_students
FROM students;

-- Display total courses
SELECT COUNT(*) AS total_courses
FROM courses;

-- END OF DAY 15 PRACTICAL