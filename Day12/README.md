# Day 12 – React Routing

## Overview

The Day 12 assignment focuses on React Router and client-side navigation through a multi-page Student Management Portal.

## Topics Covered

- Introduction to React Router
- BrowserRouter
- Routes and Route
- Link and NavLink
- Navigation between Pages
- Dynamic Route Parameters
- Basic 404 Page

## Practical Tasks

- Install and configure React Router.
- Create Home, About, Students and Contact pages.
- Implement navigation without a full page reload.
- Display individual student information using dynamic routing.
- Create a 404 Not Found page.

## Project – Student Management Portal

A responsive multi-page React application that allows users to navigate between different pages and view student records using client-side routing.

## Features

- Navigation bar with active link highlighting.
- Home, About, Students and Contact pages.
- Student profile cards.
- Individual student details using dynamic route parameters.
- Contact form with basic validation.
- Custom 404 Not Found page.
- Responsive design using CSS.
- Reusable navigation and footer components.

## Application Routes

| Route | Page |
|---|---|
| / | Home Page |
| /about | About Page |
| /students | Student Records |
| /students/:id | Individual Student Details |
| /contact | Contact Page |
| * | 404 Not Found Page |

## Project Structure

```text
Day12/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Students.jsx
│   │   ├── StudentDetails.jsx
│   │   ├── Contact.jsx
│   │   └── NotFound.jsx
│   ├── studentsData.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── Java_Full_Stack_Development_Day_12.docx
└── README.md
```

## Technologies Used

- React.js
- React Router DOM
- JavaScript (ES6)
- JSX
- HTML5
- CSS3
- Vite
- Node.js
- Visual Studio Code

## How to Run

Navigate to the Day12 folder and execute:

```bash
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## Expected Output

- Running multi-page React application.
- Smooth client-side navigation.
- Six sample student profile cards.
- Dynamic student details pages.
- Active navigation link highlighting.
- Working 404 Not Found page.

The student records are fictional sample data.
The contact form is a frontend demonstration and does not send actual messages.

## Learning Outcomes

- Understood React Router fundamentals.
- Configured routing using BrowserRouter.
- Created routes using Routes and Route.
- Implemented navigation using Link and NavLink.
- Retrieved dynamic route parameters using useParams.
- Handled invalid routes using a custom 404 page.
- Developed a responsive multi-page React application.

## Author

**Samiksha Vinod Gaikwad**

Java Full Stack Development Intern

TechnoSignia Internship 2026