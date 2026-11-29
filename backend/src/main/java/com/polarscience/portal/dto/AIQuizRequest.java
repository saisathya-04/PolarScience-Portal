package com.polarscience.portal.dto;

import com.polarscience.portal.enums.DifficultyLevel;
import com.polarscience.portal.enums.TargetAudience;

public class AIQuizRequest {
    private String text;
    private Long researchId;
    private int questionCount = 5; // 5, 10, 15
    private String questionType = "MCQ"; // MCQ, TRUE_FALSE
    private DifficultyLevel difficulty = DifficultyLevel.BEGINNER;
    private TargetAudience targetAudience = TargetAudience.SCHOOL_STUDENT;

    public AIQuizRequest() {
    }

    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }

    public Long getResearchId() {
        return researchId;
    }

    public void setResearchId(Long researchId) {
        this.researchId = researchId;
    }

    public int getQuestionCount() {
        return questionCount;
    }

    public void setQuestionCount(int questionCount) {
        this.questionCount = questionCount;
    }

    public String getQuestionType() {
        return questionType;
    }

    public void setQuestionType(String questionType) {
        this.questionType = questionType;
    }

    public DifficultyLevel getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(DifficultyLevel difficulty) {
        this.difficulty = difficulty;
    }

    public TargetAudience getTargetAudience() {
        return targetAudience;
    }

    public void setTargetAudience(TargetAudience targetAudience) {
        this.targetAudience = targetAudience;
    }
}
