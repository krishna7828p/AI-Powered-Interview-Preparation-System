package com.example.AIApp.controller;

import com.example.AIApp.entity.User;
import com.example.AIApp.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/users")

public class UserController {
    @Autowired
    private UserService userService;
    @GetMapping
    public Optional<User> login(@RequestParam String email, @RequestParam String password){
        return userService.login(email,password);
    }

    @PostMapping("/add")
    public User signUp(@RequestBody User user){
        return userService.signUp(user);
    }
}
