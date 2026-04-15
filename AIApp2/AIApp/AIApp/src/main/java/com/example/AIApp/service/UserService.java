package com.example.AIApp.service;

import com.example.AIApp.entity.User;
import com.example.AIApp.repo.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {
    @Autowired
    private UserRepo userRepo;
    public Optional<User> login(String email,String password){
        return userRepo.findByEmailAndPassword(email,password);
    }

    public User signUp(User user){
        return userRepo.save(user);
    }
}
