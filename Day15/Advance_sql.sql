USE student_management_day14;

SHOW TABLES;

SELECT * FROM students;

SELECT * FROM courses;
SELECT COUNT(*) AS total_students
FROM students;

SELECT COUNT(*) AS total_courses
FROM courses;

SELECT SUM(fees) AS total_course_fees
FROM courses;

SELECT ROUND(AVG(marks), 2) AS average_marks
FROM students;

SELECT MIN(marks) AS minimum_marks
FROM students;

SELECT MAX(marks) AS maximum_marks
FROM students;

SELECT
    COUNT(*) AS total_students,
    SUM(marks) AS total_marks,
    ROUND(AVG(marks), 2) AS average_marks,
    MIN(marks) AS minimum_marks,
    MAX(marks) AS maximum_marks
FROM students;

SELECT city, COUNT(*) AS total_students
FROM students
GROUP BY city;

SELECT city, ROUND(AVG(marks), 2) AS average_marks
FROM students
GROUP BY city;

SELECT course_id, COUNT(*) AS total_students
FROM students
GROUP BY course_id;

SELECT city,
       MAX(marks) AS highest_marks,
       MIN(marks) AS lowest_marks
FROM students
GROUP BY city;

SELECT city, COUNT(*) AS total_students
FROM students
GROUP BY city
HAVING COUNT(*) > 2;


SELECT
    s.student_id,
    s.student_name,
    s.city,
    c.course_name,
    c.fees
FROM students s
INNER JOIN courses c
ON s.course_id = c.course_id;

SELECT
    s.student_name,
    c.course_name,
    c.duration_months
FROM students s
LEFT JOIN courses c
ON s.course_id = c.course_id;

SELECT
    s.student_name,
    c.course_name,
    c.fees
FROM students s
RIGHT JOIN courses c
ON s.course_id = c.course_id;

SELECT
    s.student_name,
    c.course_name
FROM students s
CROSS JOIN courses c;

SELECT
    s.student_name,
    s.marks,
    c.course_name
FROM students s
INNER JOIN courses c
ON s.course_id = c.course_id
WHERE c.course_name = 'Computer Science';

SELECT
    c.course_name,
    COUNT(s.student_id) AS total_students
FROM courses c
LEFT JOIN students s
ON c.course_id = s.course_id
GROUP BY c.course_id, c.course_name;

SELECT student_name, marks
FROM students
WHERE marks > (
    SELECT AVG(marks)
    FROM students
);

SELECT student_name, marks
FROM students
WHERE marks = (
    SELECT MAX(marks)
    FROM students
);

SELECT student_name, marks
FROM students
WHERE marks = (
    SELECT MIN(marks)
    FROM students
);

SELECT student_name, course_id
FROM students
WHERE course_id = (
    SELECT course_id
    FROM courses
    WHERE course_name = 'Computer Science'
);

SELECT student_name, course_id
FROM students
WHERE course_id IN (
    SELECT course_id
    FROM courses
    WHERE fees > 100000
);

SELECT course_name
FROM courses c
WHERE EXISTS (
    SELECT 1
    FROM students s
    WHERE s.course_id = c.course_id
);

SELECT student_name, course_id, marks
FROM students s
WHERE marks > (
    SELECT AVG(marks)
    FROM students
    WHERE course_id = s.course_id
);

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

DESC courses;

DESC students;

SHOW CREATE TABLE students;



CREATE INDEX idx_student_name
ON students(student_name);

SHOW INDEX FROM students;

SELECT * FROM students
WHERE city = 'Nagpur';

EXPLAIN SELECT * FROM students
WHERE city = 'Nagpur';

DROP INDEX idx_city ON students;

SHOW INDEX FROM students;

SELECT student_name, COUNT(*) AS total
FROM students
GROUP BY student_name
HAVING COUNT(*) > 1;

SELECT email, COUNT(*) AS total
FROM students
GROUP BY email
HAVING COUNT(*) > 1;

SELECT course_name, COUNT(*) AS total
FROM courses
GROUP BY course_name
HAVING COUNT(*) > 1;

SELECT DISTINCT city
FROM students;

SHOW CREATE TABLE students;

SHOW CREATE TABLE courses;

SHOW TABLES;

SELECT * FROM students;

SELECT * FROM courses;