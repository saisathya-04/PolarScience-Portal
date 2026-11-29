package com.polarscience.portal.dto;

import java.util.List;

public class AISimplifyResponse {
    private String topic;
    private String simpleExplanation;
    private String whyItMatters;
    private List<String> keyPoints;
    private String didYouKnow;
    private String targetAudience;
    private String difficulty;

    public AISimplifyResponse() {
    }

    public String getTopic() {
        return topic;
    }

    public void setTopic(String topic) {
        this.topic = topic;
    }

    public String getSimpleExplanation() {
        return simpleExplanation;
    }

    public void setSimpleExplanation(String simpleExplanation) {
        this.simpleExplanation = simpleExplanation;
    }

    public String getWhyItMatters() {
        return whyItMatters;
    }

    public void setWhyItMatters(String whyItMatters) {
        this.whyItMatters = whyItMatters;
    }

    public List<String> getKeyPoints() {
        return keyPoints;
    }

    public void setKeyPoints(List<String> keyPoints) {
        this.keyPoints = keyPoints;
    }

    public String getDidYouKnow() {
        return didYouKnow;
    }

    public void setDidYouKnow(String didYouKnow) {
        this.didYouKnow = didYouKnow;
    }

    public String getTargetAudience() {
        return targetAudience;
    }

    public void setTargetAudience(String targetAudience) {
        this.targetAudience = targetAudience;
    }

    public String getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(String difficulty) {
        this.difficulty = difficulty;
    }
}
