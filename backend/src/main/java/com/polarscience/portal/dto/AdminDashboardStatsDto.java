package com.polarscience.portal.dto;

import java.util.Map;

public class AdminDashboardStatsDto {
    private long totalReports;
    private long totalDatasets;
    private long totalPublications;
    private long totalResearchPapers;
    private long totalInstitutionalActivities;
    private long totalPhotos;
    private long totalVideos;
    private long totalUsers;
    private long totalAiGenerated;
    private long pendingApprovals;
    private long approvedContent;

    private Map<String, Long> researchByRegion;
    private Map<String, Long> researchByArea;
    private Map<String, Long> usersByRole;

    public AdminDashboardStatsDto() {
    }

    public long getTotalReports() {
        return totalReports;
    }

    public void setTotalReports(long totalReports) {
        this.totalReports = totalReports;
    }

    public long getTotalDatasets() {
        return totalDatasets;
    }

    public void setTotalDatasets(long totalDatasets) {
        this.totalDatasets = totalDatasets;
    }

    public long getTotalPublications() {
        return totalPublications;
    }

    public void setTotalPublications(long totalPublications) {
        this.totalPublications = totalPublications;
    }

    public long getTotalResearchPapers() {
        return totalResearchPapers;
    }

    public void setTotalResearchPapers(long totalResearchPapers) {
        this.totalResearchPapers = totalResearchPapers;
    }

    public long getTotalInstitutionalActivities() {
        return totalInstitutionalActivities;
    }

    public void setTotalInstitutionalActivities(long totalInstitutionalActivities) {
        this.totalInstitutionalActivities = totalInstitutionalActivities;
    }

    public long getTotalPhotos() {
        return totalPhotos;
    }

    public void setTotalPhotos(long totalPhotos) {
        this.totalPhotos = totalPhotos;
    }

    public long getTotalVideos() {
        return totalVideos;
    }

    public void setTotalVideos(long totalVideos) {
        this.totalVideos = totalVideos;
    }

    public long getTotalUsers() {
        return totalUsers;
    }

    public void setTotalUsers(long totalUsers) {
        this.totalUsers = totalUsers;
    }

    public long getTotalAiGenerated() {
        return totalAiGenerated;
    }

    public void setTotalAiGenerated(long totalAiGenerated) {
        this.totalAiGenerated = totalAiGenerated;
    }

    public long getPendingApprovals() {
        return pendingApprovals;
    }

    public void setPendingApprovals(long pendingApprovals) {
        this.pendingApprovals = pendingApprovals;
    }

    public long getApprovedContent() {
        return approvedContent;
    }

    public void setApprovedContent(long approvedContent) {
        this.approvedContent = approvedContent;
    }

    public Map<String, Long> getResearchByRegion() {
        return researchByRegion;
    }

    public void setResearchByRegion(Map<String, Long> researchByRegion) {
        this.researchByRegion = researchByRegion;
    }

    public Map<String, Long> getResearchByArea() {
        return researchByArea;
    }

    public void setResearchByArea(Map<String, Long> researchByArea) {
        this.researchByArea = researchByArea;
    }

    public Map<String, Long> getUsersByRole() {
        return usersByRole;
    }

    public void setUsersByRole(Map<String, Long> usersByRole) {
        this.usersByRole = usersByRole;
    }
}
