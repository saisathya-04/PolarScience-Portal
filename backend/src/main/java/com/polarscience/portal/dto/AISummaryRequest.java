package com.polarscience.portal.dto;

public class AISummaryRequest {
    private String text;
    private Long researchId;
    private String title;

    public AISummaryRequest() {
    }

    public AISummaryRequest(String text, Long researchId, String title) {
        this.text = text;
        this.researchId = researchId;
        this.title = title;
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

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }
}
