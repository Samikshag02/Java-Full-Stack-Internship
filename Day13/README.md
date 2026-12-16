# Day 13 – Database Fundamentals

## Overview

The Day 13 assignment focuses on database fundamentals, relational database design, primary keys, foreign keys and ER diagrams using MySQL.

## Topics Covered

- Introduction to Databases
- Relational Databases
- Tables, Rows and Columns
- Primary Keys and Foreign Keys
- Relationships Between Tables
- Introduction to MySQL and PostgreSQL
- Database Design Basics
- ER Diagrams

## Practical Assignment

Designed and implemented a Student Management Database using MySQL Workbench.

## Database Details

- Database Name: student_management
- Database Management System: MySQL
- Total Tables: 2
- Sample Student Records: 10
- Sample Course Records: 5
- Relationship: One-to-Many

## Database Tables

### Courses Table

| Column | Data Type | Constraint |
|---|---|---|
| course_id | INT | Primary Key, Auto Increment |
| course_name | VARCHAR(100) | NOT NULL |
| duration_months | INT | |
| fees | DECIMAL(10,2) | |

### Students Table

| Column | Data Type | Constraint |
|---|---|---|
| student_id | INT | Primary Key, Auto Increment |
| student_name | VARCHAR(100) | NOT NULL |
| email | VARCHAR(100) | UNIQUE, NOT NULL |
| phone | VARCHAR(15) | |
| admission_date | DATE | |
| course_id | INT | Foreign Key, NOT NULL |

## Table Relationship

The courses and students tables have a one-to-many relationship.

One course can have multiple students, while each student belongs to one course.

The course_id column in the students table references the course_id primary key in the courses table.

## ER Diagram

![Student Management ER Diagram](ER_Diagram.png)

The ER diagram was generated using the Reverse Engineer feature of MySQL Workbench.

## SQL Operations Performed

- Created the student_management database.
- Created courses and students tables.
- Implemented primary key and foreign key constraints.
- Inserted sample course and student records.
- Displayed records using SELECT queries.
- Verified table structure using DESC.
- Combined student and course records using INNER JOIN.
- Generated an ER diagram.

## Project Structure

```text
Day13/
├── student_management.sql
├── Student_Management.mwb
├── ER_Diagram.png
├── Java_Full_Stack_Development_Day_13.docx
└── README.md
```

## How to Run

1. Open MySQL Workbench.
2. Connect to the local MySQL server.
3. Open the student_management.sql file.
4. Execute the script on a fresh practice database.
5. Verify the database and table records.
6. Open Student_Management.mwb to view the database model.

## Technologies Used

- MySQL
- MySQL Workbench
- SQL
- ER Modelling
- Visual Studio Code

## Expected Output

- Student Management database.
- Courses and students tables.
- Primary and foreign key implementation.
- One-to-many table relationship.
- Student and course information using INNER JOIN.
- ER diagram representing the database structure.

The student and course records contain fictional practice data.

## Learning Outcomes

- Understood relational database fundamentals.
- Learned to create databases and tables.
- Implemented primary and foreign keys.
- Understood relationships between tables.
- Practised SQL queries.
- Generated an ER diagram using reverse engineering.

## Author

**Samiksha Vinod Gaikwad**

Java Full Stack Development Intern

TechnoSignia Internship 2026