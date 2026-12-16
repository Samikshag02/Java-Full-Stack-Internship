package com.technosignia.springbootfundamentals.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class HelloController {

    private final String welcomeMessage;

    public HelloController(
            @Value("${app.welcome.message}") String welcomeMessage) {
        this.welcomeMessage = welcomeMessage;
    }

    // Basic Hello World endpoint
    @GetMapping("/hello")
    public String hello() {
        return "Hello World!";
    }

    // Access application configuration
    @GetMapping("/message")
    public String message() {
        return welcomeMessage;
    }

    // Request parameter example
    @GetMapping("/welcome")
    public String welcome(@RequestParam(name = "name") String name) {
        return "Welcome, " + name + "!";
    }

    // JSON response example
    @GetMapping("/info")
    public Map<String, String> info() {

        return Map.of(
                "application", "Spring Boot Fundamentals",
                "day", "17",
                "status", "Running");
    }
}