package com.polarscience.portal.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.polarscience.portal.dto.QuizResultResponse;
import com.polarscience.portal.dto.QuizSubmitRequest;
import com.polarscience.portal.entity.Quiz;
import com.polarscience.portal.entity.QuizAttempt;
import com.polarscience.portal.entity.QuizQuestion;
import com.polarscience.portal.entity.User;
import com.polarscience.portal.exception.BadRequestException;
import com.polarscience.portal.exception.ResourceNotFoundException;
import com.polarscience.portal.repository.QuizAttemptRepository;
import com.polarscience.portal.repository.QuizRepository;
import com.polarscience.portal.repository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class QuizService {

    private final QuizRepository quizRepository;
    private final QuizAttemptRepository attemptRepository;
    private final UserRepository userRepository;
    private final ObjectMapper objectMapper;

    public QuizService(QuizRepository quizRepository,
                       QuizAttemptRepository attemptRepository,
                       UserRepository userRepository) {
        this.quizRepository = quizRepository;
        this.attemptRepository = attemptRepository;
        this.userRepository = userRepository;
        this.objectMapper = new ObjectMapper();
    }

    private User getCurrentUser() {
        try {
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            if (auth != null && auth.isAuthenticated() && !auth.getName().equals("anonymousUser")) {
                return userRepository.findByUsername(auth.getName()).orElse(null);
            }
        } catch (Exception ignored) {
        }
        return null;
    }

    @Transactional(readOnly = true)
    public List<Quiz> getAllQuizzes() {
        return quizRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Quiz getQuizById(Long id) {
        return quizRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Quiz not found with id: " + id));
    }

    @Transactional
    public QuizResultResponse submitQuiz(QuizSubmitRequest request) {
        if (request == null) {
            throw new BadRequestException("Quiz submission is required");
        }
        if (request.getQuizId() == null) {
            throw new BadRequestException("Quiz id is required");
        }

        Quiz quiz = quizRepository.findById(request.getQuizId())
                .orElseThrow(() -> new ResourceNotFoundException("Quiz not found with id: " + request.getQuizId()));

        Map<Long, String> userAnswers = request.getAnswers() != null ? request.getAnswers() : Map.of();
        int score = 0;
        List<QuizResultResponse.QuestionFeedback> feedbackList = new ArrayList<>();

        for (QuizQuestion q : quiz.getQuestions()) {
            String selected = userAnswers.get(q.getId());
            boolean isCorrect = selected != null && selected.trim().equalsIgnoreCase(q.getCorrectAnswer().trim());
            if (isCorrect) {
                score++;
            }
            feedbackList.add(new QuizResultResponse.QuestionFeedback(
                    q.getId(),
                    q.getQuestionText(),
                    selected,
                    q.getCorrectAnswer(),
                    isCorrect,
                    q.getExplanation()
            ));
        }

        int total = quiz.getQuestions().size();
        double percentage = total > 0 ? ((double) score / total) * 100.0 : 0.0;
        percentage = Math.round(percentage * 10.0) / 10.0;
        boolean passed = percentage >= 60.0;

        QuizResultResponse response = new QuizResultResponse();
        response.setQuizId(quiz.getId());
        response.setQuizTitle(quiz.getTitle());
        response.setScore(score);
        response.setTotalQuestions(total);
        response.setPercentage(percentage);
        response.setPassed(passed);
        response.setFeedback(feedbackList);

        // Save attempt for user if authenticated
        User currentUser = getCurrentUser();
        try {
            QuizAttempt attempt = new QuizAttempt();
            attempt.setQuizId(quiz.getId());
            attempt.setQuizTitle(quiz.getTitle());
            attempt.setUser(currentUser);
            attempt.setScore(score);
            attempt.setTotalQuestions(total);
            attempt.setPercentage(percentage);
            attempt.setAnswersJson(objectMapper.writeValueAsString(userAnswers));
            attemptRepository.save(attempt);
        } catch (Exception ignored) {
        }

        return response;
    }

    @Transactional(readOnly = true)
    public List<QuizAttempt> getUserAttempts() {
        User user = getCurrentUser();
        if (user == null) {
            return List.of();
        }
        return attemptRepository.findByUserIdOrderByCompletedAtDesc(user.getId());
    }
}
