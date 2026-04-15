package com.example.AIApp.service;




import com.example.AIApp.dto.AnalyzeInDTO;
import com.example.AIApp.dto.GenerateQuestionInDTO;
import com.example.AIApp.entity.Attempt;
import com.example.AIApp.entity.Question;
import com.example.AIApp.entity.User;
import com.example.AIApp.repo.AttemptRepo;
import com.example.AIApp.repo.QuestionRepo;

import com.example.AIApp.repo.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.*;
import java.util.*;
import java.util.*;

@Service
public class OpenAIService {

    @Autowired
    private QuestionRepo questionRepository;
    @Autowired
    private AttemptRepo attemptRepo;
    @Autowired
    private UserRepo userRepo;
    private  final String API_URL = "https://openrouter.ai/api/v1/chat/completions";
    private  final String API_KEY ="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";

    public Question generateQuestions(GenerateQuestionInDTO generateQuestionInDTO) {
        String topic= generateQuestionInDTO.getTopic();
        String level = generateQuestionInDTO.getLevel();
        int id = generateQuestionInDTO.getUserId();
        List<Question> questions = questionRepository.getUnAttemptedQuestion(topic, level, id);
        System.out.println(".log1............................................");
        if(questions.isEmpty())
        {
            System.out.println(".log2............................................");
            RestTemplate restTemplate = new RestTemplate();

            Map<String, Object> request = new HashMap<>();
            request.put("model", "mistralai/mistral-7b-instruct");
            request.put("messages", List.of(
                    Map.of("role", "user", "content", "Generate 5 interview questions about " + topic + "with difficulty level:"+level +
                            ". Please provide only questions, no answers or explanations.")
            ));

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.setBearerAuth(API_KEY);

            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(request, headers);
            ResponseEntity<Map> response = restTemplate.exchange(
                    API_URL,
                    HttpMethod.POST,
                    entity,
                    Map.class
            );

            //  Extract text from response
            Map<String, Object> message = (Map<String, Object>) ((List<Map<String, Object>>) response.getBody().get("choices"))
                    .get(0)
                    .get("message");

            String content = message.get("content").toString();

            //  Clean unwanted tokens
            content = content.replaceAll("<s>|</s>|\\[OUT\\]|\\[IN\\]", "").trim();


            String[] questionsArray = content.split("\\n");

            System.out.println("QuestionArray  "+ questionsArray.toString());

            for (String q : questionsArray) {
                q = q.trim();

                // Skip junk lines
                if (q.isEmpty() || q.length() < 5 || q.startsWith("<") || q.startsWith("[")) {
                    continue;
                }

                // Remove numbering like 1., 2), -, etc.
                q = q.replaceAll("^[0-9]+[.)\\-\\s]*", "").trim();

                // Skip intro lines like "Here are 5 questions..."
                if (q.toLowerCase().contains("here are") || q.toLowerCase().contains("questions about")) {
                    continue;
                }

                Question question = new Question();
                question.setTopic(topic);
                question.setQuestionText(q);
                question.setLevel(level);
                questionRepository.save(question);
                System.out.println(question);
            }
            List<Question> getQuestion = questionRepository.getUnAttemptedQuestion(topic, level, id);;
            System.out.println(getQuestion);
            Random r = new Random();
            int rand = r.nextInt(getQuestion.size());
             System.out.println("under_if"+getQuestion.get(rand));
            return getQuestion.get(rand);

        }
        else{
            Random r = new Random();
            int rand = r.nextInt(questions.size());
            System.out.println("outer_if"+questions.get(rand).toString());
            return questions.get(rand);
        }
    }

    public ResponseEntity<Map> analyzeAnswer(AnalyzeInDTO analyzeInDTO) {
        String question = analyzeInDTO.getQuestion();
        String answer = analyzeInDTO.getAnswer();
        System.out.println("inside analyze");

        String prompt = "You are an interview evaluator. Analyze the following answer:\n"
                + "Question: " + question + "\n"
                + "Answer: " + answer + "\n"
                + "Give feedback about clarity, correctness, and improvements.";

        RestTemplate restTemplate = new RestTemplate();

        Map<String, Object> request = new HashMap<>();
        request.put("model", "mistralai/mistral-7b-instruct");
        request.put("messages", List.of(
                Map.of("role", "user", "content", prompt)));

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(API_KEY);

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(request, headers);
        ResponseEntity<Map> response = restTemplate.exchange(
                API_URL,
                HttpMethod.POST,
                entity,
                Map.class
        );

        String feedback = "No feedback received";

        try {
            Map<String, Object> body = response.getBody();
            if (body != null && body.containsKey("choices")) {
                List<Map<String, Object>> choices = (List<Map<String, Object>>) body.get("choices");
                if (choices != null && !choices.isEmpty()) {
                    Map<String, Object> firstChoice = choices.get(0);
                    if (firstChoice.containsKey("message")) {
                        Map<String, Object> message = (Map<String, Object>) firstChoice.get("message");
                        feedback = (String) message.get("content");
                    }
                }
            }
        } catch (Exception e) {
            feedback = "Error extracting feedback: " + e.getMessage();
        }

        Map<String, String> result = new HashMap<>();
        result.put("feedback", feedback);



        Attempt attempt = new Attempt();
        User user = userRepo.findById(analyzeInDTO.getUserId()).orElseThrow();
        Question question1 = questionRepository.findById(analyzeInDTO.getQuestionId()).orElseThrow();
        attempt.setUser(user);

        attempt.setQuestion(question1);
        attemptRepo.save(attempt);
        System.out.println(response);
        return ResponseEntity.ok(result);
    }
}
