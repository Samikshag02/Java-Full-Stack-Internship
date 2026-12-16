package com.technosignia.studentmanagement.repository;

import com.technosignia.studentmanagement.entity.Student;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;

@Repository
public class StudentRepository {

    private final List<Student> students = new ArrayList<>();

    public StudentRepository() {

        students.add(new Student(
                1, "Aditi Patil", "Computer Science", "Pune"));

        students.add(new Student(
                2, "Rahul Sharma", "Information Technology", "Nagpur"));

        students.add(new Student(
                3, "Sneha Jadhav", "Computer Science", "Nagpur"));

        students.add(new Student(
                4, "Rohan Deshmukh", "Electronics Engineering", "Pune"));

        students.add(new Student(
                5, "Priya Shinde", "Information Technology", "Nagpur"));
    }

    // Retrieve all students
    public List<Student> findAll() {
        return students;
    }

    // Retrieve student by ID
    public Student findById(int id) {

        for (Student student : students) {

            if (student.getId() == id) {
                return student;
            }
        }

        return null;
    }
}