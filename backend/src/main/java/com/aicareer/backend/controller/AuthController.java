package com.aicareer.backend.controller;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.aicareer.backend.model.User;
import com.aicareer.backend.repository.UserRepository;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/test")
    public String test() {
        return "Backend is Working!";
    }

    @PostMapping("/register")
    public String register(@RequestBody User user) {

        Optional<User> existingUser = userRepository.findByEmail(user.getEmail());

        if (existingUser.isPresent()) {
            return "Email already exists";
        }

        userRepository.save(user);

        return "Registration Successful";
    }

    @PostMapping("/login")
    public String login(@RequestBody User user) {

        Optional<User> existingUser = userRepository.findByEmail(user.getEmail());

        if (existingUser.isEmpty()) {
            return "User not found";
        }

        if (existingUser.get().getPassword().equals(user.getPassword())) {
            return "Login Successful";
        }

        return "Invalid Password";
    }
}