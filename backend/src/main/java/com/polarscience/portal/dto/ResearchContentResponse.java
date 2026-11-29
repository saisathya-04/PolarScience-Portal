package com.polarscience.portal.dto;

import com.polarscience.portal.entity.ResearchContent;
import com.polarscience.portal.enums.ApprovalStatus;
import com.polarscience.portal.enums.ContentType;
import com.polarscience.portal.enums.PolarRegion;
import com.polarscience.portal.enums.ResearchArea;

import java.time.LocalDateTime;

public class ResearchContentResponse {

    private Long id;
    private String title;
    private String description;
    private ContentType contentType;
    private PolarRegion region;
    private ResearchArea researchArea;
    private Integer year;
    private String author;
    private String institution;
    private String keywords;
    private String fileUrl;
    private String fileName;
    private Long fileSize;
    private String mimeType;
    private String thumbnailUrl;
    private String extractedText;
    private ApprovalStatus status;
    private Long viewsCount;
    private Long downloadsCount;
    private Long uploaderId;
    private String uploaderName;
    private String rejectionReason;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public ResearchContentResponse() {
    }

    public static ResearchContentResponse fromEntity(ResearchContent entity) {
        ResearchContentResponse res = new ResearchContentResponse();
        res.setId(entity.getId());
        res.setTitle(entity.getTitle());
        res.setDescription(entity.getDescription());
        res.setContentType(entity.getContentType());
        res.setRegion(entity.getRegion());
        res.setResearchArea(entity.getResearchArea());
        res.setYear(entity.getYear());
        res.setAuthor(entity.getAuthor());
        res.setInstitution(entity.getInstitution());
        res.setKeywords(entity.getKeywords());
        res.setFileUrl(entity.getFileUrl());
        res.setFileName(entity.getFileName());
        res.setFileSize(entity.getFileSize());
        res.setMimeType(entity.getMimeType());
        res.setThumbnailUrl(entity.getThumbnailUrl());
        res.setExtractedText(entity.getExtractedText());
        res.setStatus(entity.getStatus());
        res.setViewsCount(entity.getViewsCount());
        res.setDownloadsCount(entity.getDownloadsCount());
        if (entity.getUploader() != null) {
            res.setUploaderId(entity.getUploader().getId());
            res.setUploaderName(entity.getUploader().getFullName());
        }
        res.setRejectionReason(entity.getRejectionReason());
        res.setCreatedAt(entity.getCreatedAt());
        res.setUpdatedAt(entity.getUpdatedAt());
        return res;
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

    public ContentType getContentType() {
        return contentType;
    }

    public void setContentType(ContentType contentType) {
        this.contentType = contentType;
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

    public String getKeywords() {
        return keywords;
    }

    public void setKeywords(String keywords) {
        this.keywords = keywords;
    }

    public String getFileUrl() {
        return fileUrl;
    }

    public void setFileUrl(String fileUrl) {
        this.fileUrl = fileUrl;
    }

    public String getFileName() {
        return fileName;
    }

    public void setFileName(String fileName) {
        this.fileName = fileName;
    }

    public Long getFileSize() {
        return fileSize;
    }

    public void setFileSize(Long fileSize) {
        this.fileSize = fileSize;
    }

    public String getMimeType() {
        return mimeType;
    }

    public void setMimeType(String mimeType) {
        this.mimeType = mimeType;
    }

    public String getThumbnailUrl() {
        return thumbnailUrl;
    }

    public void setThumbnailUrl(String thumbnailUrl) {
        this.thumbnailUrl = thumbnailUrl;
    }

    public String getExtractedText() {
        return extractedText;
    }

    public void setExtractedText(String extractedText) {
        this.extractedText = extractedText;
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

    public Long getDownloadsCount() {
        return downloadsCount;
    }

    public void setDownloadsCount(Long downloadsCount) {
        this.downloadsCount = downloadsCount;
    }

    public Long getUploaderId() {
        return uploaderId;
    }

    public void setUploaderId(Long uploaderId) {
        this.uploaderId = uploaderId;
    }

    public String getUploaderName() {
        return uploaderName;
    }

    public void setUploaderName(String uploaderName) {
        this.uploaderName = uploaderName;
    }

    public String getRejectionReason() {
        return rejectionReason;
    }

    public void setRejectionReason(String rejectionReason) {
        this.rejectionReason = rejectionReason;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
