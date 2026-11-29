package com.polarscience.portal.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "ai_content_logs")
public class AIContentLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 50)
    private String promptType; // SUMMARY, SIMPLIFY, ARTICLE, QUIZ, SOCIAL

    private String sourceTitle;

    @Column(columnDefinition = "TEXT")
    private String sourceTextSnippet;

    @Column(columnDefinition = "TEXT")
    private String generatedContent;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    public AIContentLog() {
    }

    public AIContentLog(String promptType, String sourceTitle, String sourceTextSnippet, String generatedContent, User user) {
        this.promptType = promptType;
        this.sourceTitle = sourceTitle;
        this.sourceTextSnippet = sourceTextSnippet;
        this.generatedContent = generatedContent;
        this.user = user;
        this.createdAt = LocalDateTime.now();
    }

    @PrePersist
    protected void onCreate() {
        if (this.createdAt == null) {
            this.createdAt = LocalDateTime.now();
        }
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getPromptType() {
        return promptType;
    }

    public void setPromptType(String promptType) {
        this.promptType = promptType;
    }

    public String getSourceTitle() {
        return sourceTitle;
    }

    public void setSourceTitle(String sourceTitle) {
        this.sourceTitle = sourceTitle;
    }

    public String getSourceTextSnippet() {
        return sourceTextSnippet;
    }

    public void setSourceTextSnippet(String sourceTextSnippet) {
        this.sourceTextSnippet = sourceTextSnippet;
    }

    public String getGeneratedContent() {
        return generatedContent;
    }

    public void setGeneratedContent(String generatedContent) {
        this.generatedContent = generatedContent;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
