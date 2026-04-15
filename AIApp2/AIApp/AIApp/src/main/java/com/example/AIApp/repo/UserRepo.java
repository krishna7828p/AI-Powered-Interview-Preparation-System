package com.example.AIApp.repo;

import com.example.AIApp.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepo extends JpaRepository<User,Long> {
    Optional<User> findByEmailAndPassword(String email, String password);
    Optional<User> findById(Long id);
}
