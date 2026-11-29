package com.polarscience.portal.dto;

import com.polarscience.portal.entity.MediaContent;
import com.polarscience.portal.enums.ApprovalStatus;
import com.polarscience.portal.enums.MediaType;
import com.polarscience.portal.enums.PolarRegion;
import com.polarscience.portal.enums.ResearchArea;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;

public class MediaContentDto {

    private Long id;

    @NotBlank
    private String title;

    private String description;

    @NotNull
    private MediaType mediaType;

    @NotNull
    private PolarRegion region;

    @NotNull
    private ResearchArea researchArea;

    private Integer year;

    private String author;

    private String institution;

    @NotBlank
    private String mediaUrl;

    private String thumbnailUrl;

    private String duration;

    private String resolution;

    private ApprovalStatus status;

    private Long viewsCount;

    private LocalDateTime createdAt;

    public MediaContentDto() {
    }

    public static MediaContentDto fromEntity(MediaContent entity) {
        MediaContentDto dto = new MediaContentDto();
        dto.setId(entity.getId());
        dto.setTitle(entity.getTitle());
        dto.setDescription(entity.getDescription());
        dto.setMediaType(entity.getMediaType());
        dto.setRegion(entity.getRegion());
        dto.setResearchArea(entity.getResearchArea());
        dto.setYear(entity.getYear());
        dto.setAuthor(entity.getAuthor());
        dto.setInstitution(entity.getInstitution());
        dto.setMediaUrl(entity.getMediaUrl());
        dto.setThumbnailUrl(entity.getThumbnailUrl());
        dto.setDuration(entity.getDuration());
        dto.setResolution(entity.getResolution());
        dto.setStatus(entity.getStatus());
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

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public MediaType getMediaType() {
        return mediaType;
    }

    public void setMediaType(MediaType mediaType) {
        this.mediaType = mediaType;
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

    public Integer getYear() {
        return year;
    }

    public void setYear(Integer year) {
        this.year = year;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public String getInstitution() {
        return institution;
    }

    public void setInstitution(String institution) {
        this.institution = institution;
    }

    public String getMediaUrl() {
        return mediaUrl;
    }

    public void setMediaUrl(String mediaUrl) {
        this.mediaUrl = mediaUrl;
    }

    public String getThumbnailUrl() {
        return thumbnailUrl;
    }

    public void setThumbnailUrl(String thumbnailUrl) {
        this.thumbnailUrl = thumbnailUrl;
    }

    public String getDuration() {
        return duration;
    }

    public void setDuration(String duration) {
        this.duration = duration;
    }

    public String getResolution() {
        return resolution;
    }

    public void setResolution(String resolution) {
        this.resolution = resolution;
    }

    public ApprovalStatus getStatus() {
        return status;
    }

    public void setStatus(ApprovalStatus status) {
        this.status = status;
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
