# Day 18 – Database Connectivity & CRUD API

## Objective

To establish database connectivity using Spring Boot and MySQL and implement REST APIs for performing CRUD operations on student records.

## Technologies Used

- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- MySQL
- Maven
- REST API
- Git and GitHub

## Topics Covered

- Spring Data JPA
- Hibernate basics
- Entity classes
- Repository interfaces
- Database configuration
- CRUD operations
- Request and response handling

## Practical Tasks

- Created a Spring Boot project using Spring Initializr.
- Configured MySQL database connectivity.
- Created a Student entity class.
- Created a StudentRepository interface.
- Implemented the service layer.
- Created REST API endpoints using a REST controller.
- Implemented Create, Read, Update and Delete operations.
- Tested student creation and retrieval using PowerShell and the browser.

## Project Structure

```text
Day18/
├── student-crud-api/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/technosignia/studentcrud/
│   │   │   │       ├── controller/
│   │   │   │       ├── entity/
│   │   │   │       ├── repository/
│   │   │   │       ├── service/
│   │   │   │       └── StudentCrudApiApplication.java
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   ├── pom.xml
│   ├── mvnw
│   └── mvnw.cmd
├── Java_Full_Stack_Development_Day_18.pdf
└── README.md
```

## Database Configuration

Database Name: `student_management_day18`

Table Name: `students`

Database: MySQL

Server Port: 8082

## Student Entity

| Field | Data Type | Description |
|-------|-----------|-------------|
| id | Long | Primary key |
| name | String | Student name |
| email | String | Student email |
| course | String | Student course |
| city | String | Student city |

## Application Architecture

Client → REST Controller → Service → Repository → MySQL

- Controller: Handles HTTP requests and responses.
- Service: Contains business logic.
- Repository: Performs database operations.
- Entity: Represents database records.
- MySQL: Stores student information permanently.

## REST API Endpoints

| HTTP Method | Endpoint | Description |
|-------------|----------|-------------|
| GET | /api/students | Retrieve all students |
| GET | /api/students/{id} | Retrieve a student by ID |
| POST | /api/students | Add a new student |
| PUT | /api/students/{id} | Update student details |
| DELETE | /api/students/{id} | Delete a student |

## CRUD Operations

- Create: Insert new student records.
- Read: Retrieve student records from the database.
- Update: Modify existing student information.
- Delete: Remove student records.

## Sample JSON Request

```json
{
  "name": "Aditi Patil",
  "email": "aditi@example.com",
  "course": "Computer Science",
  "city": "Pune"
}
```

## How to Run

### Step 1: Create MySQL Database

```sql
CREATE DATABASE IF NOT EXISTS student_management_day18;
```

### Step 2: Configure Database Credentials

Configure the database URL and use environment variables for the MySQL username and password in application.properties.

### Step 3: Navigate to Project Folder

```powershell
cd student-crud-api
```

### Step 4: Set Environment Variables

```powershell
$env:DB_USERNAME = "root"
$env:DB_PASSWORD = [System.Net.NetworkCredential]::new("", (Read-Host "Enter MySQL password" -AsSecureString)).Password
```

### Step 5: Run Spring Boot Application

```powershell
mvn spring-boot:run
```

### Step 6: Access REST API

http://localhost:8082/api/students

## Database Verification

```sql
USE student_management_day18;

SHOW TABLES;

DESC students;

SELECT * FROM students;
```

## Learning Outcomes

- Understood Spring Data JPA and Hibernate.
- Established Spring Boot and MySQL connectivity.
- Created entity and repository classes.
- Implemented layered backend architecture.
- Developed REST APIs for CRUD operations.
- Understood JSON request and response handling.
- Practised REST API testing and database verification.

## Expected Output

- Working Student CRUD REST API.
- Database connectivity established.
- Student records stored and retrieved from MySQL.
- CRUD operations supported through REST endpoints.

## Author

**Samiksha Vinod Gaikwad**

Technosignia Internship 2026

Java Full Stack Development