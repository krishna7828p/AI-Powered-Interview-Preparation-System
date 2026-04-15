package com.example.AIApp.repo;

import com.example.AIApp.entity.Question;
import org.springframework.data.domain.Page;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.awt.print.Pageable;
import java.util.*;

public interface QuestionRepo extends JpaRepository<Question,Long> {


    ArrayList<Question> findByTopic( String topic);
    List<Question> findByTopicAndLevel(String topic,String level);


    @Query(value = "select q.* from question q\n" +
            "left join attempt a on q.question_id = a.question_id and a.user_id =:userId\n" +
            "where a.attempt_id is null and q.topic=:topic and q.level=:level ORDER BY q.question_id ASC", nativeQuery = true)
    List<Question> getUnAttemptedQuestion(@Param("topic") String topic, @Param("level") String level, @Param("userId") int userId);

}

