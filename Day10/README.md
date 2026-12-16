# Day 10 – Introduction to React.js

## Overview

The Day 10 assignment focuses on understanding React.js fundamentals and developing a Student Profile Dashboard using reusable components, JSX, props and Vite.

## Topics Covered

- Introduction to React.js
- Advantages of React.js
- React Components
- JSX (JavaScript XML)
- Functional Components
- Props
- Introduction to Vite
- React Project Structure

## Practical Tasks

- Create a React application using Vite.
- Understand the src and public folders.
- Create Header, Footer and Home components.
- Create a reusable StudentCard component.
- Pass data between components using props.
- Run the React application locally.

## Project – Student Profile Dashboard

The Student Profile Dashboard displays student information dynamically using reusable React components.

### Features

- Responsive dashboard layout.
- Reusable student profile cards.
- Display of student name, roll number, department and marks.
- Conditional rendering of pass/fail status.
- Total student count.
- Passed student count.
- Average marks calculation.
- Dynamic data rendering using map().
- Array operations using filter() and reduce().

## Components

| Component | Description |
|---|---|
| Header.jsx | Displays the dashboard title and subtitle. |
| Home.jsx | Manages student data and dashboard statistics. |
| StudentCard.jsx | Displays individual student information using props. |
| Footer.jsx | Displays developer and internship information. |
| App.jsx | Combines all components into the main application. |

## Project Structure

```text
Day10/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── Home.jsx
│   │   └── StudentCard.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── Java_Full_Stack_Development_Day_10.docx
└── README.md
```

## Technologies Used

- React.js
- JavaScript (ES6)
- JSX
- HTML5
- CSS3
- Vite
- Node.js
- Visual Studio Code

## How to Run the Application

### Step 1: Navigate to the project directory

```bash
cd Day10
```

### Step 2: Install dependencies

```bash
npm install
```

### Step 3: Start the development server

```bash
npm run dev
```

### Step 4: Open the application

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173
```

## Expected Output

- Successfully running React application.
- Reusable functional components.
- Dynamic student profile cards.
- Total Students: 6
- Passed Students: 5
- Average Marks: 76.50
- Responsive and user-friendly dashboard.

## Learning Outcomes

- Understood the fundamentals of React.js.
- Learned how to create a React application using Vite.
- Understood JSX syntax and functional components.
- Practised passing data using props.
- Implemented reusable React components.
- Rendered dynamic data using JavaScript array methods.
- Understood conditional rendering in React.
- Developed a responsive Student Profile Dashboard.

## Author

**Samiksha Vinod Gaikwad**

Java Full Stack Development Intern

TechnoSignia Internship 2026