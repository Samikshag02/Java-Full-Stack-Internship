
// Initial Student Data

let students = [
    { id: 101, name: "Aditi Patil", department: "CSE", marks: 85 },
    { id: 102, name: "Rahul Sharma", department: "IT", marks: 78 },
    { id: 103, name: "Sneha Jadhav", department: "CSE", marks: 92 },
    { id: 104, name: "Rohan Deshmukh", department: "ENTC", marks: 81 },
    { id: 105, name: "Priya Shinde", department: "IT", marks: 88 }
];

let nextId = 106;

// DOM Element Selection

const studentForm = document.getElementById("studentForm");

const studentTable = document.getElementById("studentTable");

const searchInput = document.getElementById("searchInput");

const filterDepartment =
    document.getElementById("filterDepartment");

const formMessage = document.getElementById("formMessage");


// Display Students using map() and Destructuring

const displayStudents = (data) => {

    studentTable.replaceChildren();

    if (data.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 6;
        cell.textContent = "No students found.";

        row.appendChild(cell);
        studentTable.appendChild(row);

        return;
    }

    const rows = data.map(student => {

        // Object Destructuring

        const { id, name, department, marks } = student;

        const status = marks >= 40 ? "Pass" : "Fail";

        const row = document.createElement("tr");

        const values = [
            id, name, department, marks, status
        ];

        values.forEach((value, index) => {

            const cell = document.createElement("td");

            cell.textContent = value;

            if (index === 4) {
                cell.className =
                    status === "Pass" ? "pass" : "fail";
            }

            row.appendChild(cell);

        });

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteStudent(id);
        });

        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        return row;

    });

    studentTable.append(...rows);

};


// Update Dashboard using reduce() and filter()

const updateDashboard = () => {

    const total = students.length;

    const totalMarks = students.reduce(
        (sum, student) => sum + student.marks, 0
    );

    const average = total > 0 ? totalMarks / total : 0;

    const passed = students.filter(
        student => student.marks >= 40
    ).length;

    document.getElementById("totalStudents").textContent =
        total;

    document.getElementById("averageMarks").textContent =
        average.toFixed(2);

    document.getElementById("passedStudents").textContent =
        passed;

};


// Search and Filter Students

const filterStudents = () => {

    const searchValue =
        searchInput.value.trim().toLowerCase();

    const selectedDepartment = filterDepartment.value;

    const filteredStudents = students.filter(student => {

        const matchesName =
            student.name.toLowerCase().includes(searchValue);

        const matchesDepartment =
            selectedDepartment === "All" ||
            student.department === selectedDepartment;

        return matchesName && matchesDepartment;

    });

    displayStudents(filteredStudents);

};


// Form Submission Event

studentForm.addEventListener("submit", (event) => {

    // Prevent Page Reload

    event.preventDefault();

    const name =
        document.getElementById("studentName").value.trim();

    const department =
        document.getElementById("department").value;

    const marksInput =
        document.getElementById("marks").value;

    const marks = Number(marksInput);

    // Input Validation

    if (!name || !department || marksInput === "" ||
        !Number.isFinite(marks) || marks < 0 || marks > 100) {

        formMessage.textContent =
            "Please enter valid student details.";

        formMessage.className = "error";

        return;
    }

    // Create New Student Object

    const newStudent = {
        id: nextId++,
        name,
        department,
        marks
    };

    // Spread Operator

    students = [...students, newStudent];

    studentForm.reset();

    formMessage.textContent =
        "Student added successfully!";

    formMessage.className = "success";

    filterStudents();

    updateDashboard();

});


// Delete Student using filter()

const deleteStudent = (id) => {

    const confirmed = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmed) {
        return;
    }

    students = students.filter(
        student => student.id !== id
    );

    formMessage.textContent =
        "Student deleted successfully!";

    formMessage.className = "success";

    filterStudents();

    updateDashboard();

};


// Search Input Event

searchInput.addEventListener("input", filterStudents);


// Department Change Event

filterDepartment.addEventListener("change", filterStudents);


// Fetch API Elements

const loadUsersButton = document.getElementById("loadUsers");

const clearUsersButton = document.getElementById("clearUsers");

const apiUsers = document.getElementById("apiUsers");

const apiStatus = document.getElementById("apiStatus");

let activeRequest = null;


// Asynchronous Function using async and await

const fetchUsers = async () => {

    if (activeRequest) {
        activeRequest.abort();
    }

    const controller = new AbortController();

    activeRequest = controller;

    apiStatus.textContent = "Loading user data...";

    apiStatus.className = "";

    apiUsers.replaceChildren();

    loadUsersButton.disabled = true;

    try {

        const response = await fetch(
    "./users.json",
    { signal: controller.signal }
);

        // Check HTTP Response

        if (!response.ok) {

            throw new Error(
                "HTTP Error: " + response.status
            );

        }

        // Convert JSON Response into JavaScript Data

        const users = await response.json();

        if (activeRequest !== controller) {
            return;
        }

        // Display API Data using map()

        const userCards = users.map(user => {

            const { name, email, phone, address } = user;

            const card = document.createElement("div");

            card.className = "user-card";

            const heading = document.createElement("h3");

            heading.textContent = name;

            card.appendChild(heading);

            const details = [
                `Email: ${email}`,
                `Phone: ${phone}`,
                `City: ${address.city}`
            ];

            details.forEach(detail => {

                const paragraph =
                    document.createElement("p");

                paragraph.textContent = detail;

                card.appendChild(paragraph);

            });

            return card;

        });

        apiUsers.append(...userCards);

        apiStatus.textContent =
            `${users.length} users loaded successfully!`;

        apiStatus.className = "success";

    } catch (error) {

        if (activeRequest !== controller) {
            return;
        }

        apiStatus.textContent =
            "Unable to fetch data: " + error.message;

        apiStatus.className = "error";

    } finally {

        if (activeRequest === controller) {

            loadUsersButton.disabled = false;

            activeRequest = null;

        }

    }

};


// Button Click Events

loadUsersButton.addEventListener("click", fetchUsers);

clearUsersButton.addEventListener("click", () => {

    if (activeRequest) {

        activeRequest.abort();

        activeRequest = null;

    }

    apiUsers.replaceChildren();

    apiStatus.textContent = "API data cleared.";

    apiStatus.className = "";

    loadUsersButton.disabled = false;

});


// Initial Dashboard Display

displayStudents(students);

updateDashboard();
