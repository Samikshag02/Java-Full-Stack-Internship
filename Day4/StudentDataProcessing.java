
package Day4;

import java.util.*;
import java.io.*;
import java.nio.file.*;
import java.util.stream.Collectors;

public class StudentDataProcessing {

    // Student Class
    static class Student {

        private int rollNo;
        private String name;
        private double marks;

        public Student(int rollNo, String name, double marks) {
            this.rollNo = rollNo;
            this.name = name;
            this.marks = marks;
        }

        public int getRollNo() {
            return rollNo;
        }

        public String getName() {
            return name;
        }

        public double getMarks() {
            return marks;
        }

        public void display() {
            System.out.printf(
                    "Roll No: %d | Name: %s | Marks: %.2f%n",
                    rollNo, name, marks);
        }
    }

    static Scanner sc = new Scanner(System.in);

    // ArrayList for storing student records
    static ArrayList<Student> students = new ArrayList<>();

    // HashMap for searching student records
    static HashMap<Integer, Student> studentMap = new HashMap<>();

    static final Path FILE_PATH = Paths.get("Day4", "students.txt");

    // Add Student
    static void addStudent() {

        System.out.print("Enter Roll Number: ");
        int rollNo = Integer.parseInt(sc.nextLine());

        if (rollNo <= 0) {
            System.out.println("Invalid roll number.");
            return;
        }

        if (studentMap.containsKey(rollNo)) {
            System.out.println("Roll number already exists.");
            return;
        }

        System.out.print("Enter Student Name: ");
        String name = sc.nextLine().trim();

        if (name.isEmpty() || name.contains(",")) {
            System.out.println("Invalid student name.");
            return;
        }

        // Array for storing subject marks
        double[] marks = new double[3];

        String[] subjects = {
                "Java", "Database", "Web Development"
        };

        double total = 0;

        for (int i = 0; i < marks.length; i++) {

            System.out.print(
                    "Enter " + subjects[i] + " Marks: ");

            marks[i] = Double.parseDouble(sc.nextLine());

            if (!Double.isFinite(marks[i]) ||
                    marks[i] < 0 || marks[i] > 100) {

                System.out.println("Marks must be between 0 and 100.");
                return;
            }

            total += marks[i];
        }

        double average = total / marks.length;

        Student student = new Student(
                rollNo, name, average);

        students.add(student);
        studentMap.put(rollNo, student);

        System.out.println("Student added successfully!");

        System.out.printf(
                "Average Marks: %.2f%n", average);
    }

    // Display All Students
    static void displayStudents() {

        if (students.isEmpty()) {
            System.out.println("No student records found.");
            return;
        }

        System.out.println("\n--- Student Records ---");

        for (Student student : students) {
            student.display();
        }
    }

    // Search Student using HashMap
    static void searchStudent() {

        System.out.print("Enter Roll Number to search: ");

        int rollNo = Integer.parseInt(sc.nextLine());

        Student student = studentMap.get(rollNo);

        if (student != null) {

            System.out.println("Student Found!");
            student.display();

        } else {

            System.out.println("Student not found.");
        }
    }

    // Sort Students by Marks
    static void sortStudents() {

        students.sort(
                Comparator.comparingDouble(Student::getMarks)
                        .reversed());

        System.out.println("\nStudents sorted by marks:");

        displayStudents();
    }

    // Filter Passed Students using Streams
    static void displayPassedStudents() {

        List<Student> passedStudents = students.stream()
                .filter(student -> student.getMarks() >= 40)
                .collect(Collectors.toList());

        if (passedStudents.isEmpty()) {

            System.out.println("No passed students found.");
            return;
        }

        System.out.println("\n--- Passed Students ---");

        passedStudents.forEach(Student::display);
    }

    // Calculate Average using Streams
    static void calculateAverage() {

        if (students.isEmpty()) {

            System.out.println("No student records available.");
            return;
        }

        double average = students.stream()
                .mapToDouble(Student::getMarks)
                .average()
                .orElse(0.0);

        System.out.printf(
                "Class Average Marks: %.2f%n", average);
    }

    // Save Records to File
    static void saveRecords() {

        try (BufferedWriter writer = Files.newBufferedWriter(FILE_PATH)) {

            for (Student student : students) {

                writer.write(
                        student.getRollNo() + "," +
                                student.getName() + "," +
                                student.getMarks());

                writer.newLine();
            }

            System.out.println("Records saved successfully!");

        } catch (IOException e) {

            System.out.println(
                    "Error saving records: " + e.getMessage());
        }
    }

    // Load Records from File
    static void loadRecords() {

        ArrayList<Student> loadedStudents = new ArrayList<>();

        HashMap<Integer, Student> loadedMap = new HashMap<>();

        try (BufferedReader reader = Files.newBufferedReader(FILE_PATH)) {

            String line;

            while ((line = reader.readLine()) != null) {

                String[] data = line.split(",", -1);

                if (data.length != 3) {
                    throw new IllegalArgumentException(
                            "Invalid file format.");
                }

                int rollNo = Integer.parseInt(data[0]);

                String name = data[1].trim();

                double marks = Double.parseDouble(data[2]);

                if (rollNo <= 0 || name.isEmpty() ||
                        !Double.isFinite(marks) ||
                        marks < 0 || marks > 100 ||
                        loadedMap.containsKey(rollNo)) {

                    throw new IllegalArgumentException(
                            "Invalid student record.");
                }

                Student student = new Student(
                        rollNo, name, marks);

                loadedStudents.add(student);
                loadedMap.put(rollNo, student);
            }

            students.clear();
            studentMap.clear();

            students.addAll(loadedStudents);
            studentMap.putAll(loadedMap);

            System.out.println("Records loaded successfully!");

        } catch (NoSuchFileException e) {

            System.out.println("No saved file found.");

        } catch (IOException | IllegalArgumentException e) {

            System.out.println(
                    "Error loading records: " + e.getMessage());
        }
    }

    // Main Method
    public static void main(String[] args) {

        int choice = 0;

        do {

            System.out.println(
                    "\n===== STUDENT DATA PROCESSING SYSTEM =====");

            System.out.println("1. Add Student");
            System.out.println("2. Display All Students");
            System.out.println("3. Search Student");
            System.out.println("4. Sort Students by Marks");
            System.out.println("5. Display Passed Students");
            System.out.println("6. Calculate Average Marks");
            System.out.println("7. Save Records to File");
            System.out.println("8. Load Records from File");
            System.out.println("9. Exit");

            System.out.print("Enter your choice: ");

            try {

                choice = Integer.parseInt(sc.nextLine());

                switch (choice) {

                    case 1:
                        addStudent();
                        break;

                    case 2:
                        displayStudents();
                        break;

                    case 3:
                        searchStudent();
                        break;

                    case 4:
                        sortStudents();
                        break;

                    case 5:
                        displayPassedStudents();
                        break;

                    case 6:
                        calculateAverage();
                        break;

                    case 7:
                        saveRecords();
                        break;

                    case 8:
                        loadRecords();
                        break;

                    case 9:
                        System.out.println("Thank you!");
                        break;

                    default:
                        System.out.println("Invalid choice.");
                }

            } catch (NumberFormatException e) {

                System.out.println(
                        "Invalid input! Please enter a valid number.");
            }

        } while (choice != 9);

        sc.close();
    }
}
