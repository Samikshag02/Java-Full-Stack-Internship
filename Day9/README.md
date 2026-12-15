
# Day 9 – Advanced JavaScript

## Java Full Stack Development Internship – TechnoSignia 2026

## 1. Objective

To understand advanced JavaScript concepts and develop an interactive Student Management Dashboard using DOM manipulation, event handling, array methods, ES6 features and asynchronous JavaScript.

## 2. Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- JSON
- Fetch API
- Node.js
- Visual Studio Code
- Live Server

## 3. Topics Covered

- DOM manipulation and event handling
- Array methods: `map()`, `filter()`, `reduce()` and `find()`
- ES6 features, arrow functions and template literals
- Array and object destructuring
- Spread and rest operators
- Promises and asynchronous JavaScript
- Async and await
- Fetch API and error handling

## 4. Project Structure

```text
Day9/
├── index.html
├── style.css
├── script.js
├── array-methods.js
├── es6-features.js
├── async-practice.js
├── users.json
├── README.md
└── Java_Full_Stack_Development_Day_9.docx
```

## 5. Practical Tasks

### Task 1: Create an Interactive Webpage

Developed a responsive Student Management Dashboard using HTML, CSS and JavaScript.

### Task 2: Button-Click and Form-Submission Events

Used `addEventListener()` to handle student registration, deletion, fetching users and clearing displayed data. Used `preventDefault()` to prevent page reload during form submission.

### Task 3: Display Dynamic Data

Used DOM manipulation to display student records, calculate total students, average marks and passed students, and generate user cards dynamically.

### Task 4: Array Filtering and Searching

- `map()` creates student rows and user cards.
- `filter()` searches students, filters departments and removes records.
- `reduce()` calculates total and average marks.
- `find()` searches for a specific student in the array practice program.

### Task 5: Asynchronous Operations and API Responses

Used Fetch API with `async` and `await` to retrieve Indian sample user records from `users.json`. Converted the response into JavaScript data using `response.json()` and displayed the records dynamically. Implemented loading messages and error handling using `try`, `catch` and `finally`.

The separate `async-practice.js` program demonstrates Promises, asynchronous execution and external API integration using JSONPlaceholder.

## 6. Dashboard Features

- Add and delete student records.
- Validate student name, department and marks.
- Search students by name.
- Filter students by department.
- Calculate total students, average marks and passed students.
- Fetch and display ten Indian sample user profiles.
- Display names, email addresses, masked phone numbers and cities.
- Clear fetched user data.
- Responsive webpage design.

## 7. JavaScript Practice Programs

| File | Description |
| --- | --- |
| `array-methods.js` | Array transformation, filtering, searching and calculations. |
| `es6-features.js` | Arrow functions, destructuring, spread, rest and default parameters. |
| `async-practice.js` | Promises, async/await and external Fetch API practice. |
| `users.json` | Ten fictional Indian sample user records. |

## 8. How to Run

### Run the Dashboard

1. Open the `Day9` folder in Visual Studio Code.
2. Open `index.html` using Live Server.
3. Add, delete, search and filter student records.
4. Click **Fetch Users** to load Indian sample user data.
5. Click **Clear Data** to remove the displayed user cards.

### Run JavaScript Practice Programs

Open a terminal inside the `Day9` folder and execute:

```powershell
node array-methods.js
node es6-features.js
node async-practice.js
```

Node.js is required. An internet connection is required for the external API example in `async-practice.js`.

## 9. Expected Output

- Interactive dashboard with five initial student records.
- Initial total students: 5.
- Initial average marks: 84.80.
- Initial passed students: 5.
- Dynamic updates after adding or deleting students.
- Search and department filtering results.
- Fetch API message: `10 users loaded successfully!`
- Console output demonstrating array methods, ES6 features and asynchronous JavaScript.

## 10. Learning Outcomes

- Understood how to manipulate HTML elements dynamically.
- Implemented button-click and form-submission events.
- Practiced modern JavaScript syntax and array methods.
- Understood Promises and asynchronous programming.
- Learned to retrieve and display JSON data using Fetch API.
- Implemented basic input validation and error handling.

## 11. Limitations

- This is a frontend application without database connectivity.
- Student records reset when the webpage is refreshed.
- The dashboard fetches a local JSON file through Live Server, not a live external user API.
- Indian user profiles are fictional and use sample email addresses and masked phone numbers.

## 12. Conclusion

Day 9 demonstrates the practical application of advanced JavaScript concepts through an interactive Student Management Dashboard and separate JavaScript practice programs. The project combines dynamic data handling, event-driven programming and asynchronous operations to create a responsive user interface.

## Author

**Samiksha Vinod Gaikwad**  
Java Full Stack Development Intern  
TechnoSignia Internship 2026
