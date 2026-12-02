package Day3;

import java.util.Scanner;
import java.util.ArrayList;

public class StudentManagement {

    // Student Class
    static class Student {

        private int rollNo;
        private String name;
        private double marks;

        // Constructor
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

        public void setMarks(double marks) {
            this.marks = marks;
        }

        public void display() {
            System.out.println("Roll Number: " + rollNo);
            System.out.println("Name: " + name);
            System.out.println("Marks: " + marks);
            System.out.println("------------------------");
        }
    }

    static Scanner sc = new Scanner(System.in);

    static ArrayList<Student> students = new ArrayList<>();

    // Search Student Helper Method
    static Student findStudent(int rollNo) {

        for (Student student : students) {

            if (student.getRollNo() == rollNo) {
                return student;
            }
        }

        return null;
    }

    // Add Student
    static void addStudent() {

        System.out.print("Enter Roll Number: ");
        int rollNo = sc.nextInt();
        sc.nextLine();

        if (findStudent(rollNo) != null) {
            System.out.println("Roll number already exists.");
            return;
        }

        System.out.print("Enter Student Name: ");
        String name = sc.nextLine();

        System.out.print("Enter Marks: ");
        double marks = sc.nextDouble();

        if (marks < 0 || marks > 100) {
            System.out.println("Invalid marks.");
            return;
        }

        Student student = new Student(rollNo, name, marks);

        students.add(student);

        System.out.println("Student added successfully!");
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

    // Search Student
    static void searchStudent() {

        System.out.print("Enter Roll Number to search: ");
        int rollNo = sc.nextInt();

        Student student = findStudent(rollNo);

        if (student != null) {
            System.out.println("Student Found!");
            student.display();
        } else {
            System.out.println("Student not found.");
        }
    }

    // Update Student Marks
    static void updateStudent() {

        System.out.print("Enter Roll Number to update: ");
        int rollNo = sc.nextInt();

        Student student = findStudent(rollNo);

        if (student != null) {

            System.out.print("Enter New Marks: ");
            double marks = sc.nextDouble();

            if (marks < 0 || marks > 100) {
                System.out.println("Invalid marks.");
                return;
            }

            student.setMarks(marks);

            System.out.println("Marks updated successfully!");

        } else {
            System.out.println("Student not found.");
        }
    }

    // Delete Student
    static void deleteStudent() {

        System.out.print("Enter Roll Number to delete: ");
        int rollNo = sc.nextInt();

        Student student = findStudent(rollNo);

        if (student != null) {

            students.remove(student);

            System.out.println("Student deleted successfully!");

        } else {
            System.out.println("Student not found.");
        }
    }

    // Main Method
    public static void main(String[] args) {

        int choice;

        do {

            System.out.println("\n===== STUDENT MANAGEMENT SYSTEM =====");
            System.out.println("1. Add Student");
            System.out.println("2. Display All Students");
            System.out.println("3. Search Student");
            System.out.println("4. Update Student Marks");
            System.out.println("5. Delete Student");
            System.out.println("6. Exit");

            System.out.print("Enter your choice: ");
            choice = sc.nextInt();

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
                    updateStudent();
                    break;

                case 5:
                    deleteStudent();
                    break;

                case 6:
                    System.out.println("Thank you!");
                    break;

                default:
                    System.out.println("Invalid choice.");
            }

        } while (choice != 6);

        sc.close();
    }
}
