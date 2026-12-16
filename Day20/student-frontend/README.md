# Day 20 – Foundation Mini Project

## Student Management Application

This project is developed as part of the Technosignia Java Full Stack Development Internship 2026.

## Objective

To develop a full-stack Student Management Application using React, Spring Boot and MySQL by implementing CRUD operations, REST API integration and database connectivity.

## Technologies Used

- HTML
- CSS
- JavaScript
- React.js
- Vite
- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- MySQL
- Maven
- Git and GitHub

## Features

- Add new student records.
- Display all student records.
- Update existing student details.
- Delete student records.
- Search students by name, email, course or city.
- Display total students, courses and cities.
- Form validation.
- Success and error notifications.
- Responsive dashboard design.
- Persistent data storage using MySQL.
- Frontend and backend API integration.

## Project Structure

```text
Day20/
├── student-backend/
│   ├── src/
│   ├── pom.xml
│   ├── mvnw
│   └── mvnw.cmd
├── student-frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── student_management.sql
├── Java_Full_Stack_Development_Day_20.pdf
└── README.md
```

## Application Architecture

React Frontend → Spring Boot REST API → MySQL Database

The React frontend communicates with the Spring Boot backend using HTTP requests and JSON responses. Spring Data JPA and Hibernate manage database operations.

## Database Configuration

Database Name: `student_management_day20`

Table Name: `students`

| Column | Description |
|--------|-------------|
| id | Unique student identifier |
| name | Student full name |
| email | Student email address |
| course | Student course |
| city | Student city |

## REST API Endpoints

| HTTP Method | Endpoint | Description |
|-------------|----------|-------------|
| GET | /api/students | Retrieve all students |
| POST | /api/students | Add a new student |
| PUT | /api/students/{id} | Update student details |
| DELETE | /api/students/{id} | Delete a student |

## CRUD Operations

- Create: Add a new student to the database.
- Read: Retrieve and display student records.
- Update: Modify existing student details.
- Delete: Remove a student from the database.

## How to Run the Project

### Step 1: Create MySQL Database

Execute the following SQL query in MySQL Workbench:

```sql
CREATE DATABASE IF NOT EXISTS student_management_day20;
```

### Step 2: Run Spring Boot Backend

Navigate to the backend folder:

```powershell
cd student-backend
```

Configure MySQL credentials:

```powershell
$env:DB_USERNAME = "root"
$env:DB_PASSWORD = [System.Net.NetworkCredential]::new("", (Read-Host "Enter MySQL password" -AsSecureString)).Password
```

Start the backend:

```powershell
mvn spring-boot:run
```

Backend URL:

http://localhost:8083/api/students

### Step 3: Run React Frontend

Open another terminal inside the Day20 folder.

```powershell
cd student-frontend
npm install
npm run dev
```

Frontend URL:

http://localhost:5174

## Application Ports

| Application | Port |
|-------------|------|
| React Frontend | 5174 |
| Spring Boot Backend | 8083 |
| MySQL Database | 3306 |

The Vite development proxy forwards frontend API requests to the Spring Boot backend.

## Testing

- Tested student registration.
- Tested student record retrieval.
- Tested student detail updates.
- Tested student deletion.
- Tested search functionality.
- Verified database records using MySQL Workbench.
- Verified frontend and backend connectivity.
- Successfully generated the React production build.

```bash
npm run build
```

## Learning Outcomes

- Understood full-stack application architecture.
- Implemented CRUD operations using REST APIs.
- Integrated React with Spring Boot.
- Established MySQL database connectivity.
- Used React state management and event handling.
- Practised form validation and API integration.
- Understood Maven and Vite project structures.
- Practised Git and GitHub project management.

## Expected Output

- Working Student Management Application.
- React frontend connected to Spring Boot backend.
- Student records stored in MySQL.
- Complete CRUD functionality.
- Project source code and documentation.

## Author

**Samiksha Vinod Gaikwad**

Technosignia Internship 2026

Java Full Stack Development