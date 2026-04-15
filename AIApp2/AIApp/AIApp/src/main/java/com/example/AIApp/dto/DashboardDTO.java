package com.example.AIApp.dto;

import com.example.AIApp.entity.Question;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.stereotype.Service;

import java.util.List;
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class DashboardDTO {
     private String username;

     private long totalAttempt;
    private long easyAttempt;
    private long mediumAttempt;
    private long hardAttempt;

    private List<Question> attemptedQuestion;
    private long totalAttemptedQuestionPages;

}
