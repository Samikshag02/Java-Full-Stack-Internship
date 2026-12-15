
// 1. Create a Promise

const checkResult = (marks) => {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            if (marks >= 40) {

                resolve("Student Passed");

            } else {

                reject("Student Failed");

            }

        }, 1000);

    });

};


// 2. Handle Promise using then() and catch()

checkResult(85)

    .then(result => {
        console.log("Promise Result:", result);
    })

    .catch(error => {
        console.log("Promise Error:", error);
    });


// 3. Async and Await

const displayResult = async () => {

    try {

        const result = await checkResult(92);

        console.log("Async/Await Result:", result);

    } catch (error) {

        console.log("Error:", error);

    }

};

displayResult();


// 4. Fetch API

const fetchData = async () => {

    console.log("Fetching API Data...");

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users/1"
        );

        if (!response.ok) {

            throw new Error(
                "HTTP Error: " + response.status
            );

        }

        const user = await response.json();

        console.log("API Response:");

        console.log("Name:", user.name);

        console.log("Email:", user.email);

        console.log("City:", user.address.city);

    } catch (error) {

        console.log("API Error:", error.message);

    }

};

fetchData();


// Demonstrate Non-blocking Execution

console.log("Other JavaScript code continues executing.");
