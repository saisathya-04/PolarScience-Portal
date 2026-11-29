package com.polarscience.portal.service;

import com.polarscience.portal.dto.ResearchContentRequest;
import com.polarscience.portal.dto.ResearchContentResponse;
import com.polarscience.portal.entity.ResearchContent;
import com.polarscience.portal.entity.User;
import com.polarscience.portal.enums.ApprovalStatus;
import com.polarscience.portal.enums.ContentType;
import com.polarscience.portal.enums.PolarRegion;
import com.polarscience.portal.enums.ResearchArea;
import com.polarscience.portal.enums.RoleName;
import com.polarscience.portal.exception.BadRequestException;
import com.polarscience.portal.exception.ResourceNotFoundException;
import com.polarscience.portal.repository.ResearchContentRepository;
import com.polarscience.portal.repository.UserRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ResearchContentService {

    private final ResearchContentRepository researchRepository;
    private final UserRepository userRepository;

    public ResearchContentService(ResearchContentRepository researchRepository, UserRepository userRepository) {
        this.researchRepository = researchRepository;
        this.userRepository = userRepository;
    }

    private User getCurrentUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth != null && auth.isAuthenticated() && !auth.getName().equals("anonymousUser")) {
            return userRepository.findByUsername(auth.getName()).orElse(null);
        }
        return null;
    }

    @Transactional(readOnly = true)
    public Page<ResearchContentResponse> searchResearch(
            String query,
            PolarRegion region,
            ContentType contentType,
            ResearchArea researchArea,
            Integer year,
            String sortBy,
            int page,
            int size) {

        Sort sort = Sort.by(Sort.Direction.DESC, "createdAt");
        if ("oldest".equalsIgnoreCase(sortBy)) {
            sort = Sort.by(Sort.Direction.ASC, "createdAt");
        } else if ("views".equalsIgnoreCase(sortBy) || "popular".equalsIgnoreCase(sortBy)) {
            sort = Sort.by(Sort.Direction.DESC, "viewsCount");
        } else if ("year".equalsIgnoreCase(sortBy)) {
            sort = Sort.by(Sort.Direction.DESC, "year");
        }

        Pageable pageable = PageRequest.of(page, size, sort);
        String searchParam = (query != null && !query.trim().isEmpty()) ? query.trim() : null;

        Page<ResearchContent> contents = researchRepository.searchWithFilters(
                searchParam, region, contentType, researchArea, year, ApprovalStatus.APPROVED, pageable
        );

        return contents.map(ResearchContentResponse::fromEntity);
    }

    @Transactional
    public ResearchContentResponse getById(Long id) {
        ResearchContent content = researchRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Research content not found with id: " + id));

        // Increment view count
        content.setViewsCount(content.getViewsCount() + 1);
        researchRepository.save(content);

        return ResearchContentResponse.fromEntity(content);
    }

    @Transactional
    public void incrementDownloadCount(Long id) {
        ResearchContent content = researchRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Research content not found with id: " + id));
        content.setDownloadsCount(content.getDownloadsCount() + 1);
        researchRepository.save(content);
    }

    @Transactional(readOnly = true)
    public List<ResearchContentResponse> getRelatedContent(Long id) {
        ResearchContent content = researchRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Research content not found with id: " + id));

        List<ResearchContent> related = researchRepository.findByRegionAndStatusAndIdNot(
                content.getRegion(), ApprovalStatus.APPROVED, id, PageRequest.of(0, 4)
        );

        return related.stream().map(ResearchContentResponse::fromEntity).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<ResearchContentResponse> getFeaturedResearch() {
        return researchRepository.findTop4ByStatusOrderByViewsCountDesc(ApprovalStatus.APPROVED)
                .stream().map(ResearchContentResponse::fromEntity).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<ResearchContentResponse> getLatestResearch() {
        return researchRepository.findTop6ByStatusOrderByCreatedAtDesc(ApprovalStatus.APPROVED)
                .stream().map(ResearchContentResponse::fromEntity).collect(Collectors.toList());
    }

    @Transactional
    public ResearchContentResponse createResearch(ResearchContentRequest request) {
        User currentUser = getCurrentUser();

        ResearchContent content = new ResearchContent();
        content.setTitle(request.getTitle());
        content.setDescription(request.getDescription());
        content.setContentType(request.getContentType());
        content.setRegion(request.getRegion());
        content.setResearchArea(request.getResearchArea());
        content.setYear(request.getYear());
        content.setAuthor(request.getAuthor() != null ? request.getAuthor() : (currentUser != null ? currentUser.getFullName() : "NCPOR Scientist"));
        content.setInstitution(request.getInstitution() != null ? request.getInstitution() : "National Centre for Polar and Ocean Research (NCPOR)");
        content.setKeywords(request.getKeywords());
        content.setFileUrl(request.getFileUrl());
        content.setFileName(request.getFileName());
        content.setFileSize(request.getFileSize());
        content.setMimeType(request.getMimeType());
        content.setThumbnailUrl(request.getThumbnailUrl());
        content.setExtractedText(request.getExtractedText());
        content.setUploader(currentUser);

        // If admin created it, auto-approve; else if researcher, set to PENDING_APPROVAL
        if (currentUser != null && currentUser.getRole() == RoleName.ROLE_ADMIN) {
            content.setStatus(request.getStatus() != null ? request.getStatus() : ApprovalStatus.APPROVED);
        } else {
            content.setStatus(ApprovalStatus.PENDING_APPROVAL);
        }

        ResearchContent saved = researchRepository.save(content);
        return ResearchContentResponse.fromEntity(saved);
    }

    @Transactional
    public ResearchContentResponse updateResearch(Long id, ResearchContentRequest request) {
        ResearchContent content = researchRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Research content not found with id: " + id));

        User currentUser = getCurrentUser();
        if (currentUser != null && currentUser.getRole() != RoleName.ROLE_ADMIN && 
                (content.getUploader() == null || !content.getUploader().getId().equals(currentUser.getId()))) {
            throw new BadRequestException("You do not have permission to modify this research");
        }

        content.setTitle(request.getTitle());
        content.setDescription(request.getDescription());
        content.setContentType(request.getContentType());
        content.setRegion(request.getRegion());
        content.setResearchArea(request.getResearchArea());
        content.setYear(request.getYear());
        content.setAuthor(request.getAuthor());
        content.setInstitution(request.getInstitution());
        content.setKeywords(request.getKeywords());
        if (request.getFileUrl() != null) content.setFileUrl(request.getFileUrl());
        if (request.getFileName() != null) content.setFileName(request.getFileName());
        if (request.getFileSize() != null) content.setFileSize(request.getFileSize());
        if (request.getThumbnailUrl() != null) content.setThumbnailUrl(request.getThumbnailUrl());
        if (request.getExtractedText() != null) content.setExtractedText(request.getExtractedText());

        ResearchContent updated = researchRepository.save(content);
        return ResearchContentResponse.fromEntity(updated);
    }

    @Transactional
    public void deleteResearch(Long id) {
        ResearchContent content = researchRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Research content not found with id: " + id));

        User currentUser = getCurrentUser();
        if (currentUser != null && currentUser.getRole() != RoleName.ROLE_ADMIN &&
                (content.getUploader() == null || !content.getUploader().getId().equals(currentUser.getId()))) {
            throw new BadRequestException("You do not have permission to delete this research");
        }

        researchRepository.delete(content);
    }

    @Transactional(readOnly = true)
    public Page<ResearchContentResponse> getMyResearch(int page, int size) {
        User currentUser = getCurrentUser();
        if (currentUser == null) {
            throw new BadRequestException("User must be authenticated");
        }
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));
        return researchRepository.findByUploaderId(currentUser.getId(), pageable)
                .map(ResearchContentResponse::fromEntity);
    }

    @Transactional
    public ResearchContentResponse approveContent(Long id) {
        ResearchContent content = researchRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Content not found: " + id));
        content.setStatus(ApprovalStatus.APPROVED);
        content.setRejectionReason(null);
        return ResearchContentResponse.fromEntity(researchRepository.save(content));
    }

    @Transactional
    public ResearchContentResponse rejectContent(Long id, String reason) {
        ResearchContent content = researchRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Content not found: " + id));
        content.setStatus(ApprovalStatus.REJECTED);
        content.setRejectionReason(reason);
        return ResearchContentResponse.fromEntity(researchRepository.save(content));
    }
}
