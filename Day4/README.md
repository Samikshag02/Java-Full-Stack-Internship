
# Day 4 - Advanced Java Programming Concepts

## Objective

To understand advanced Java programming concepts
and implement a Student Data Processing Application
using collections, exception handling, file handling
and Java Streams.

## Technologies Used

- Java
- Java Development Kit (JDK)
- Visual Studio Code

## Files

| Filename | Description |
|---|---|
| StudentDataProcessing.java | Main Java application |
| students.txt | Generated student records file |
| README.md | Project documentation |

## Concepts Implemented

- Arrays
- Strings
- ArrayList
- HashMap
- Java Collections Framework
- Searching and Sorting
- Exception Handling
- File Handling
- Java Streams
- Lambda Expressions
- Comparator
- BufferedReader and BufferedWriter

## Application Features

1. Add student records.
2. Calculate average marks of three subjects.
3. Display all student records.
4. Search students using roll numbers.
5. Sort students according to marks.
6. Filter passed students using Java Streams.
7. Calculate class average marks.
8. Save student records to a text file.
9. Load previously saved records.
10. Handle invalid numeric inputs.
11. Prevent duplicate roll numbers.
12. Validate student marks.

## Data Structures Used

### Array

Stores marks for Java, Database and Web Development.

### ArrayList

Stores multiple student objects dynamically.

### HashMap

Stores roll numbers as keys and student objects
as values for efficient searching.

## File Handling

Student records are stored in students.txt.

The application uses BufferedWriter to save records
and BufferedReader to retrieve saved records.

The file stores roll number, student name and
average marks in comma-separated format.

## Java Streams

Java Streams are used to filter passed students
and calculate the average marks of the class.

## Exception Handling

Try-catch blocks are used to handle invalid numeric
inputs, file handling errors and invalid saved records.

## How to Run

Open the terminal in the main internship folder.

Compile the program:

    javac Day4/StudentDataProcessing.java

Execute the program:

    java Day4.StudentDataProcessing

Select the required operation from the menu.

## Limitations

- Records must be saved manually before exiting.
- Previously saved records must be loaded manually.
- Only average marks are stored permanently.
- Passing status is based on an average of 40 marks.
- Loading records replaces current in-memory records.
- No database connectivity is implemented.

## Learning Outcome

- Understood Java collections and data structures.
- Implemented searching and sorting techniques.
- Learned to handle exceptions.
- Implemented permanent file-based storage.
- Used Java Streams for data processing.
- Developed a menu-driven Java application.

## Conclusion

Successfully implemented advanced Java programming
concepts through a Student Data Processing Application
using arrays, collections, file handling, exception
handling and Java Streams.
