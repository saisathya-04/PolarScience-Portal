package com.polarscience.portal.dto;

import com.polarscience.portal.enums.DifficultyLevel;
import com.polarscience.portal.enums.TargetAudience;

public class AISimplifyRequest {
    private String text;
    private Long researchId;
    private TargetAudience targetAudience = TargetAudience.SCHOOL_STUDENT;
    private DifficultyLevel difficulty = DifficultyLevel.BEGINNER;

    public AISimplifyRequest() {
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

    public TargetAudience getTargetAudience() {
        return targetAudience;
    }

    public void setTargetAudience(TargetAudience targetAudience) {
        this.targetAudience = targetAudience;
    }

    public DifficultyLevel getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(DifficultyLevel difficulty) {
        this.difficulty = difficulty;
    }
}
