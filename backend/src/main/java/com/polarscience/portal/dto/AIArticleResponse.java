package com.polarscience.portal.dto;

import java.util.List;

public class AIArticleResponse {
    private String title;
    private String subtitle;
    private String authorByline;
    private String readTime;
    private String introduction;
    private List<String> mainFindings;
    private String scientificContext;
    private String whyItMatters;
    private String conclusion;

    public AIArticleResponse() {
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getSubtitle() {
        return subtitle;
    }

    public void setSubtitle(String subtitle) {
        this.subtitle = subtitle;
    }

    public String getAuthorByline() {
        return authorByline;
    }

    public void setAuthorByline(String authorByline) {
        this.authorByline = authorByline;
    }

    public String getReadTime() {
        return readTime;
    }

    public void setReadTime(String readTime) {
        this.readTime = readTime;
    }

    public String getIntroduction() {
        return introduction;
    }

    public void setIntroduction(String introduction) {
        this.introduction = introduction;
    }

    public List<String> getMainFindings() {
        return mainFindings;
    }

    public void setMainFindings(List<String> mainFindings) {
        this.mainFindings = mainFindings;
    }

    public String getScientificContext() {
        return scientificContext;
    }

    public void setScientificContext(String scientificContext) {
        this.scientificContext = scientificContext;
    }

    public String getWhyItMatters() {
        return whyItMatters;
    }

    public void setWhyItMatters(String whyItMatters) {
        this.whyItMatters = whyItMatters;
    }

    public String getConclusion() {
        return conclusion;
    }

    public void setConclusion(String conclusion) {
        this.conclusion = conclusion;
    }
}
