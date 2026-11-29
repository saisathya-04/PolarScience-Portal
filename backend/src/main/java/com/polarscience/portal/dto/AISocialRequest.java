package com.polarscience.portal.dto;

public class AISocialRequest {
    private String text;
    private Long researchId;
    private String platform = "Instagram"; // Instagram, LinkedIn, Twitter, Facebook
    private String tone = "Engaging"; // Engaging, Scientific, Educational, News

    public AISocialRequest() {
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

    public String getPlatform() {
        return platform;
    }

    public void setPlatform(String platform) {
        this.platform = platform;
    }

    public String getTone() {
        return tone;
    }

    public void setTone(String tone) {
        this.tone = tone;
    }
}
