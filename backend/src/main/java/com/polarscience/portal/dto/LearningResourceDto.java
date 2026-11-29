package com.polarscience.portal.dto;

import com.polarscience.portal.entity.LearningResource;
import com.polarscience.portal.enums.DifficultyLevel;
import com.polarscience.portal.enums.LearningCategory;
import com.polarscience.portal.enums.PolarRegion;
import com.polarscience.portal.enums.ResearchArea;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;

public class LearningResourceDto {

    private Long id;

    @NotBlank
    private String title;

    @NotNull
    private LearningCategory category;

    @NotNull
    private DifficultyLevel level;

    private String summary;

    private String fullContent;

    private String keyPoints;

    private String didYouKnow;

    private String videoUrl;

    private String thumbnailUrl;

    private Integer readTimeMinutes;

    private PolarRegion region;

    private ResearchArea researchArea;

    private Long viewsCount;

    private LocalDateTime createdAt;

    public LearningResourceDto() {
    }

    public static LearningResourceDto fromEntity(LearningResource entity) {
        LearningResourceDto dto = new LearningResourceDto();
        dto.setId(entity.getId());
        dto.setTitle(entity.getTitle());
        dto.setCategory(entity.getCategory());
        dto.setLevel(entity.getLevel());
        dto.setSummary(entity.getSummary());
        dto.setFullContent(entity.getFullContent());
        dto.setKeyPoints(entity.getKeyPoints());
        dto.setDidYouKnow(entity.getDidYouKnow());
        dto.setVideoUrl(entity.getVideoUrl());
        dto.setThumbnailUrl(entity.getThumbnailUrl());
        dto.setReadTimeMinutes(entity.getReadTimeMinutes());
        dto.setRegion(entity.getRegion());
        dto.setResearchArea(entity.getResearchArea());
        dto.setViewsCount(entity.getViewsCount());
        dto.setCreatedAt(entity.getCreatedAt());
        return dto;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public LearningCategory getCategory() {
        return category;
    }

    public void setCategory(LearningCategory category) {
        this.category = category;
    }

    public DifficultyLevel getLevel() {
        return level;
    }

    public void setLevel(DifficultyLevel level) {
        this.level = level;
    }

    public String getSummary() {
        return summary;
    }

    public void setSummary(String summary) {
        this.summary = summary;
    }

    public String getFullContent() {
        return fullContent;
    }

    public void setFullContent(String fullContent) {
        this.fullContent = fullContent;
    }

    public String getKeyPoints() {
        return keyPoints;
    }

    public void setKeyPoints(String keyPoints) {
        this.keyPoints = keyPoints;
    }

    public String getDidYouKnow() {
        return didYouKnow;
    }

    public void setDidYouKnow(String didYouKnow) {
        this.didYouKnow = didYouKnow;
    }

    public String getVideoUrl() {
        return videoUrl;
    }

    public void setVideoUrl(String videoUrl) {
        this.videoUrl = videoUrl;
    }

    public String getThumbnailUrl() {
        return thumbnailUrl;
    }

    public void setThumbnailUrl(String thumbnailUrl) {
        this.thumbnailUrl = thumbnailUrl;
    }

    public Integer getReadTimeMinutes() {
        return readTimeMinutes;
    }

    public void setReadTimeMinutes(Integer readTimeMinutes) {
        this.readTimeMinutes = readTimeMinutes;
    }

    public PolarRegion getRegion() {
        return region;
    }

    public void setRegion(PolarRegion region) {
        this.region = region;
    }

    public ResearchArea getResearchArea() {
        return researchArea;
    }

    public void setResearchArea(ResearchArea researchArea) {
        this.researchArea = researchArea;
    }

    public Long getViewsCount() {
        return viewsCount;
    }

    public void setViewsCount(Long viewsCount) {
        this.viewsCount = viewsCount;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
