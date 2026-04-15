package com.example.AIApp.repo;

import com.example.AIApp.entity.Attempt;
import com.example.AIApp.entity.Question;
import org.springframework.data.domain.Page;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import org.springframework.data.domain.Pageable;
import java.util.List;

public interface AttemptRepo extends JpaRepository<Attempt,Long> {
List<Attempt> findByUserId(Long userId);
long countByUserId(Long userId);
    @Query("select count(a) from Attempt a where a.user.id = :userId and a.question.level = :level")
    long countByUser_IdAndQuestion_Level(Long userId, String level);

    Page<Attempt> findByUserId(Long userId, Pageable pageable);
    Page<Attempt> findByUser_IdAndQuestion_Topic(
            Long userId,
            String topic,
            Pageable pageable
    );

}
