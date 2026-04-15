package com.example.AIApp.controller;


import com.example.AIApp.dto.GenerateQuestionInDTO;
import com.example.AIApp.dto.AnalyzeInDTO;
import com.example.AIApp.entity.Question;
import com.example.AIApp.repo.QuestionRepo;
import com.example.AIApp.service.OpenAIService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/ai")

public class AIController {

    @Autowired
    private OpenAIService openAIService;
    @Autowired
    private QuestionRepo questionRepository;
    @PostMapping("/generate")
    public Question generateQuestions(@RequestBody GenerateQuestionInDTO generateQuestionInDTO) {
        return openAIService.generateQuestions(generateQuestionInDTO);
    }
//    @PostMapping("/generate")
//    public Question generateQuestions(@RequestParam String topic,@RequestParam String level) {
//        return openAIService.generateQuestions(topic,level);
//    }


    @PostMapping("/analyze")
    public ResponseEntity<Map> analyzeAnswer(@RequestBody AnalyzeInDTO analyzeInDTO) {


        // Call the AI Service
        ResponseEntity<Map> aiResponse = openAIService.analyzeAnswer(analyzeInDTO);

//        Map<String, String> response = new HashMap<>();
//        response.put("feedback", aiResponse);
        return aiResponse;
    }
}
