package com.polarscience.portal.controller;

import com.polarscience.portal.dto.QuizResultResponse;
import com.polarscience.portal.dto.QuizSubmitRequest;
import com.polarscience.portal.entity.Quiz;
import com.polarscience.portal.entity.QuizAttempt;
import com.polarscience.portal.service.QuizService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/quiz")
public class QuizController {

    private final QuizService quizService;

    public QuizController(QuizService quizService) {
        this.quizService = quizService;
    }

    @GetMapping
    public ResponseEntity<List<Quiz>> getAllQuizzes() {
        return ResponseEntity.ok(quizService.getAllQuizzes());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Quiz> getQuizById(@PathVariable Long id) {
        return ResponseEntity.ok(quizService.getQuizById(id));
    }

    @PostMapping("/{id}/submit")
    public ResponseEntity<QuizResultResponse> submitQuiz(
            @PathVariable Long id,
            @Valid @RequestBody QuizSubmitRequest request) {
        request.setQuizId(id);
        return ResponseEntity.ok(quizService.submitQuiz(request));
    }

    @GetMapping("/attempts")
    public ResponseEntity<List<QuizAttempt>> getUserAttempts() {
        return ResponseEntity.ok(quizService.getUserAttempts());
    }
}
