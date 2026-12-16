package com.technosignia.studentcrud.service;

import com.technosignia.studentcrud.entity.Student;
import com.technosignia.studentcrud.repository.StudentRepository;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    // Constructor Dependency Injection
    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // CREATE - Save new student
    public Student addStudent(Student student) {

        student.setId(null);

        return studentRepository.save(student);
    }

    // READ - Retrieve all students
    public List<Student> getAllStudents() {

        return studentRepository.findAll();
    }

    // READ - Retrieve student by ID
    public Optional<Student> getStudentById(Long id) {

        return studentRepository.findById(id);
    }

    // UPDATE - Modify existing student
    public Optional<Student> updateStudent(
            Long id, Student updatedStudent) {

        return studentRepository.findById(id).map(student -> {

            student.setName(updatedStudent.getName());
            student.setEmail(updatedStudent.getEmail());
            student.setCourse(updatedStudent.getCourse());
            student.setCity(updatedStudent.getCity());

            return studentRepository.save(student);
        });
    }

    // DELETE - Remove existing student
    public boolean deleteStudent(Long id) {

        Optional<Student> student = studentRepository.findById(id);

        if (student.isPresent()) {

            studentRepository.delete(student.get());
            return true;
        }

        return false;
    }
}