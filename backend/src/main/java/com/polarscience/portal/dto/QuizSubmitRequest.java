package com.polarscience.portal.dto;

import jakarta.validation.constraints.NotNull;

import java.util.Map;

public class QuizSubmitRequest {
    private Long quizId;

    @NotNull(message = "Answers are required")
    private Map<Long, String> answers; // questionId -> selected answer

    public QuizSubmitRequest() {
    }

    public QuizSubmitRequest(Long quizId, Map<Long, String> answers) {
        this.quizId = quizId;
        this.answers = answers;
    }

    public Long getQuizId() {
        return quizId;
    }

    public void setQuizId(Long quizId) {
        this.quizId = quizId;
    }

    public Map<Long, String> getAnswers() {
        return answers;
    }

    public void setAnswers(Map<Long, String> answers) {
        this.answers = answers;
    }
}
