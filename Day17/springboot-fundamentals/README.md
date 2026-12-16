# Day 17 - Spring Boot Fundamentals

## Objective
To understand Spring Boot fundamentals, REST API
development, dependency injection and HTTP methods.

## Topics Covered
- Spring Boot project structure
- Spring Initializr
- Controllers and REST controllers
- Request mappings
- HTTP methods
- Dependency injection
- Application configuration
- JSON request and response

## Practical Tasks
- Created a Spring Boot project using Spring Initializr.
- Configured application.properties and server port.
- Implemented Hello World and welcome endpoints.
- Created Student Model, Service and Controller.
- Implemented constructor dependency injection.
- Developed GET, POST, PUT and DELETE APIs.
- Tested endpoints using a browser and PowerShell.
- Verified HTTP status codes.
- Resolved a 400 Bad Request during POST testing
  by including the ID field in the JSON request.

## Technologies Used
- Java
- Spring Boot
- Spring Web
- Spring Boot DevTools
- Apache Maven
- JSON
- PowerShell
- Visual Studio Code
- Git and GitHub

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/hello | Hello World |
| GET | /api/message | Configuration message |
| GET | /api/welcome?name=Samiksha | Welcome message |
| GET | /api/info | Application information |
| GET | /api/students | Retrieve all students |
| GET | /api/students/1 | Retrieve student by ID |
| POST | /api/students | Add a student |
| PUT | /api/students/6 | Update a student |
| DELETE | /api/students/6 | Delete a student |

## HTTP Status Codes
- 200 OK
- 201 Created
- 204 No Content
- 400 Bad Request
- 404 Not Found

## How to Run

Navigate to the Spring Boot project folder:

cd springboot-fundamentals

Start the application:

mvn spring-boot:run

Server URL: http://localhost:8081

Hello World API: http://localhost:8081/api/hello

Student API: http://localhost:8081/api/students

## Data Storage
The application uses an in-memory ArrayList to store
sample student records. Records reset when the
application restarts.

## Learning Outcome
Gained practical knowledge of Spring Boot configuration,
REST controllers, dependency injection, request mapping,
CRUD operations and API testing.

## Author
Samiksha Vinod Gaikwad

Technosignia Internship 2026
Java Full Stack Development