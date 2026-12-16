package com.technosignia.springbootfundamentals.service;

import com.technosignia.springbootfundamentals.model.Student;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class StudentService {

    private final List<Student> students = new ArrayList<>();

    private int nextId = 6;

    public StudentService() {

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

    // GET - Retrieve all students
    public synchronized List<Student> getAllStudents() {
        return new ArrayList<>(students);
    }

    // GET - Retrieve student by ID
    public synchronized Student getStudentById(int id) {

        for (Student student : students) {

            if (student.getId() == id) {
                return student;
            }
        }

        return null;
    }

    // POST - Add new student
    public synchronized Student addStudent(Student student) {

        student.setId(nextId++);
        students.add(student);

        return student;
    }

    // PUT - Update existing student
    public synchronized Student updateStudent(int id, Student updatedStudent) {

        Student student = getStudentById(id);

        if (student != null) {

            student.setName(updatedStudent.getName());
            student.setCourse(updatedStudent.getCourse());
            student.setCity(updatedStudent.getCity());
        }

        return student;
    }

    // DELETE - Remove student
    public synchronized boolean deleteStudent(int id) {

        return students.removeIf(
                student -> student.getId() == id);
    }
}