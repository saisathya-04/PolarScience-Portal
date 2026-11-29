package com.polarscience.portal.dto;

import java.util.List;

public class AIQuizResponse {
    private String quizTitle;
    private String topic;
    private String difficulty;
    private List<AIQuizQuestionDto> questions;

    public static class AIQuizQuestionDto {
        private String question;
        private List<String> options;
        private String correctAnswer;
        private String explanation;
        private String questionType;

        public AIQuizQuestionDto() {
        }

        public AIQuizQuestionDto(String question, List<String> options, String correctAnswer, String explanation, String questionType) {
            this.question = question;
            this.options = options;
            this.correctAnswer = correctAnswer;
            this.explanation = explanation;
            this.questionType = questionType;
        }

        public String getQuestion() {
            return question;
        }

        public void setQuestion(String question) {
            this.question = question;
        }

        public List<String> getOptions() {
            return options;
        }

        public void setOptions(List<String> options) {
            this.options = options;
        }

        public String getCorrectAnswer() {
            return correctAnswer;
        }

        public void setCorrectAnswer(String correctAnswer) {
            this.correctAnswer = correctAnswer;
        }

        public String getExplanation() {
            return explanation;
        }

        public void setExplanation(String explanation) {
            this.explanation = explanation;
        }

        public String getQuestionType() {
            return questionType;
        }

        public void setQuestionType(String questionType) {
            this.questionType = questionType;
        }
    }

    public AIQuizResponse() {
    }

    public String getQuizTitle() {
        return quizTitle;
    }

    public void setQuizTitle(String quizTitle) {
        this.quizTitle = quizTitle;
    }

    public String getTopic() {
        return topic;
    }

    public void setTopic(String topic) {
        this.topic = topic;
    }

    public String getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(String difficulty) {
        this.difficulty = difficulty;
    }

    public List<AIQuizQuestionDto> getQuestions() {
        return questions;
    }

    public void setQuestions(List<AIQuizQuestionDto> questions) {
        this.questions = questions;
    }
}
