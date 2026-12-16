package com.technosignia.studentmanagement.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloController {

    @GetMapping("/")
    public String home() {
        return "Welcome to Student Management System!";
    }

    @GetMapping("/api/hello")
    public String hello() {
        return "Hello! Spring Boot API is working successfully.";
    }
}