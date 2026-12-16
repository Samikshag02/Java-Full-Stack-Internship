package com.technosignia.studentmanagement.service;

import com.technosignia.studentmanagement.entity.Student;
import com.technosignia.studentmanagement.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    // Constructor Dependency Injection
    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // Retrieve all students
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // Retrieve student by ID
    public Student getStudentById(int id) {
        return studentRepository.findById(id);
    }

    // Search students by city
    public List<Student> getStudentsByCity(String city) {

        return studentRepository.findAll()
                .stream()
                .filter(student -> student.getCity().equalsIgnoreCase(city))
                .toList();
    }

    // Count total students
    public int getTotalStudents() {
        return studentRepository.findAll().size();
    }
}