package com.polarscience.portal.dto;

import java.util.List;

public class AISummaryResponse {
    private String title;
    private String executiveSummary;
    private List<String> keyFindings;
    private List<String> importantFacts;
    private String researchSignificance;
    private List<String> keywords;

    public AISummaryResponse() {
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getExecutiveSummary() {
        return executiveSummary;
    }

    public void setExecutiveSummary(String executiveSummary) {
        this.executiveSummary = executiveSummary;
    }

    public List<String> getKeyFindings() {
        return keyFindings;
    }

    public void setKeyFindings(List<String> keyFindings) {
        this.keyFindings = keyFindings;
    }

    public List<String> getImportantFacts() {
        return importantFacts;
    }

    public void setImportantFacts(List<String> importantFacts) {
        this.importantFacts = importantFacts;
    }

    public String getResearchSignificance() {
        return researchSignificance;
    }

    public void setResearchSignificance(String researchSignificance) {
        this.researchSignificance = researchSignificance;
    }

    public List<String> getKeywords() {
        return keywords;
    }

    public void setKeywords(List<String> keywords) {
        this.keywords = keywords;
    }
}
