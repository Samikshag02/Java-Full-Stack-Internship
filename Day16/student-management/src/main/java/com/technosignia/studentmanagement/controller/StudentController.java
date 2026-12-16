package com.technosignia.studentmanagement.controller;

import com.technosignia.studentmanagement.entity.Student;
import com.technosignia.studentmanagement.service.StudentService;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentController {

    private final StudentService studentService;

    // Constructor Dependency Injection
    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    // GET all students
    @GetMapping
    public List<Student> getAllStudents() {
        return studentService.getAllStudents();
    }

    // GET student by ID
    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudentById(
            @PathVariable int id) {

        Student student = studentService.getStudentById(id);

        if (student == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(student);
    }

    // GET students by city
    @GetMapping("/city/{city}")
    public List<Student> getStudentsByCity(
            @PathVariable String city) {

        return studentService.getStudentsByCity(city);
    }

    // GET total number of students
    @GetMapping("/count")
    public Map<String, Integer> getTotalStudents() {

        return Map.of(
                "totalStudents",
                studentService.getTotalStudents());
    }
}