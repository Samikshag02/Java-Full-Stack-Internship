# Day 16 - Backend Development Introduction

## Objective
To understand backend development, REST APIs,
Spring Boot architecture and frontend-backend communication.

## Project
Student Management System

## Topics Covered
- Backend development
- Client-server communication
- HTTP methods and status codes
- REST API concepts
- HTTP request and response
- JSON data format
- Spring Boot introduction
- Maven basics
- Spring Boot project structure
- Layered backend architecture
- React and Spring Boot integration

## Practical Tasks
- Configured Java JDK, Maven and JAVA_HOME.
- Created a Spring Boot project.
- Developed the first REST API.
- Created Entity, Repository, Service and Controller layers.
- Implemented student retrieval, searching and filtering.
- Tested REST API endpoints.
- Created a React frontend.
- Connected React to Spring Boot using the Fetch API.
- Implemented loading status and error handling.

## Technologies Used
- Java JDK 23.0.2
- Spring Boot 4.2.0
- Apache Maven 3.9.11
- React
- Vite
- JavaScript
- HTML and CSS
- Visual Studio Code
- Git and GitHub

## Backend Architecture

React Frontend
    |
Controller
    |
Service
    |
Repository
    |
In-memory Student Records

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | Welcome message |
| GET | /api/hello | Test REST API |
| GET | /api/students | Retrieve all students |
| GET | /api/students/1 | Retrieve student by ID |
| GET | /api/students/city/Nagpur | Filter students by city |
| GET | /api/students/count | Count total students |

## How to Run

### Backend

cd student-management

mvn spring-boot:run

Backend URL: http://localhost:8080

### Frontend

cd student-frontend

npm install

npm run dev -- --port 5173 --strictPort

Frontend URL: http://localhost:5173

## Learning Outcome
Understood layered backend architecture, REST API
development and client-server communication between
React and Spring Boot.

## Note
Student records are stored in memory for this introductory
practical. MySQL integration will be implemented separately.

## Author
Samiksha Vinod Gaikwad

Technosignia Internship 2026
Java Full Stack Development