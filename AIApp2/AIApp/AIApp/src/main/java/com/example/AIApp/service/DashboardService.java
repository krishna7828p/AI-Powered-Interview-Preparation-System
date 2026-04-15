package com.example.AIApp.service;

import com.example.AIApp.dto.DashboardDTO;
import com.example.AIApp.entity.Attempt;
import com.example.AIApp.entity.Question;
import com.example.AIApp.entity.User;
import com.example.AIApp.repo.AttemptRepo;
import com.example.AIApp.repo.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DashboardService {

    @Autowired
    private AttemptRepo attemptRepo;

    @Autowired
    private UserRepo userRepo;

    /**
     * Dashboard data with topic-based pagination
     */
    public DashboardDTO getDashboardDto(
            Long userId,
            int page,
            int size,
            String topic
    ) {

        // 🔹 Validate user
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        DashboardDTO dashboardDTO = new DashboardDTO();
        dashboardDTO.setUsername(user.getName());

        /* ---------------- COUNTS (NO PAGINATION) ---------------- */
        dashboardDTO.setTotalAttempt(
                attemptRepo.countByUserId(userId)
        );

        dashboardDTO.setEasyAttempt(
                attemptRepo.countByUser_IdAndQuestion_Level(userId, "easy")
        );

        dashboardDTO.setMediumAttempt(
                attemptRepo.countByUser_IdAndQuestion_Level(userId, "medium")
        );

        dashboardDTO.setHardAttempt(
                attemptRepo.countByUser_IdAndQuestion_Level(userId, "hard")
        );

        /*PAGINATION + TOPIC FILTER  */
        Page<Attempt> attemptPage;

        if (topic == null || topic.equalsIgnoreCase("all")) {
            // 🔹 All topics
            attemptPage = attemptRepo.findByUserId(
                    userId,
                    PageRequest.of(page, size)
            );
        } else {
            // 🔹 Topic-wise pagination
            attemptPage = attemptRepo.findByUser_IdAndQuestion_Topic(
                    userId,
                    topic,
                    PageRequest.of(page, size)
            );
        }


        List<Question> attemptedQuestions =
                attemptPage.getContent()
                        .stream()
                        .map(Attempt::getQuestion)
                        .toList();

        dashboardDTO.setAttemptedQuestion(attemptedQuestions);

        dashboardDTO.setTotalAttemptedQuestionPages(
                attemptPage.getTotalPages()
        );

        return dashboardDTO;
    }
}
