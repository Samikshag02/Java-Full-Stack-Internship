CREATE DATABASE IF NOT EXISTS student_management_day20;

USE student_management_day20;

SHOW TABLES;

USE student_management_day20;

SHOW TABLES;

DESC students;

SELECT * FROM students;

USE student_management_day20;

SHOW TABLES;

DESC students;

SELECT * FROM students;

SELECT COUNT(*) AS total_students
FROM students;

SELECT course, COUNT(*) AS student_count
FROM students
GROUP BY course;