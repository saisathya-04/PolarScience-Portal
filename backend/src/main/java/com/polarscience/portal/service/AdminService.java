package com.polarscience.portal.service;

import com.polarscience.portal.dto.AdminDashboardStatsDto;
import com.polarscience.portal.dto.ResearchContentResponse;
import com.polarscience.portal.entity.ResearchContent;
import com.polarscience.portal.entity.User;
import com.polarscience.portal.enums.*;
import com.polarscience.portal.exception.ResourceNotFoundException;
import com.polarscience.portal.repository.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class AdminService {

    private final ResearchContentRepository researchRepository;
    private final MediaContentRepository mediaRepository;
    private final UserRepository userRepository;
    private final AIContentLogRepository aiLogRepository;

    public AdminService(ResearchContentRepository researchRepository,
                        MediaContentRepository mediaRepository,
                        UserRepository userRepository,
                        AIContentLogRepository aiLogRepository) {
        this.researchRepository = researchRepository;
        this.mediaRepository = mediaRepository;
        this.userRepository = userRepository;
        this.aiLogRepository = aiLogRepository;
    }

    @Transactional(readOnly = true)
    public AdminDashboardStatsDto getDashboardStats() {
        AdminDashboardStatsDto stats = new AdminDashboardStatsDto();

        stats.setTotalReports(researchRepository.countByContentTypeAndStatus(ContentType.REPORT, ApprovalStatus.APPROVED));
        stats.setTotalDatasets(researchRepository.countByContentTypeAndStatus(ContentType.DATASET, ApprovalStatus.APPROVED));
        stats.setTotalPublications(researchRepository.countByContentTypeAndStatus(ContentType.PUBLICATION, ApprovalStatus.APPROVED));
        stats.setTotalResearchPapers(researchRepository.countByContentTypeAndStatus(ContentType.RESEARCH_PAPER, ApprovalStatus.APPROVED));
        stats.setTotalInstitutionalActivities(researchRepository.countByContentTypeAndStatus(ContentType.ACTIVITY, ApprovalStatus.APPROVED));

        stats.setTotalPhotos(mediaRepository.countByMediaTypeAndStatus(MediaType.PHOTO, ApprovalStatus.APPROVED));
        stats.setTotalVideos(mediaRepository.countByMediaTypeAndStatus(MediaType.VIDEO, ApprovalStatus.APPROVED));

        stats.setTotalUsers(userRepository.count());
        stats.setTotalAiGenerated(aiLogRepository.count());

        stats.setPendingApprovals(researchRepository.countByStatus(ApprovalStatus.PENDING_APPROVAL));
        stats.setApprovedContent(researchRepository.countByStatus(ApprovalStatus.APPROVED));

        // Regional breakdown
        Map<String, Long> regionMap = new HashMap<>();
        for (PolarRegion r : PolarRegion.values()) {
            regionMap.put(r.name(), researchRepository.countByRegionAndStatus(r, ApprovalStatus.APPROVED));
        }
        stats.setResearchByRegion(regionMap);

        // Research area breakdown
        Map<String, Long> areaMap = new HashMap<>();
        for (ResearchArea a : ResearchArea.values()) {
            areaMap.put(a.name(), researchRepository.countByResearchAreaAndStatus(a, ApprovalStatus.APPROVED));
        }
        stats.setResearchByArea(areaMap);

        // Users by role
        Map<String, Long> roleMap = new HashMap<>();
        for (RoleName r : RoleName.values()) {
            roleMap.put(r.name(), userRepository.countByRole(r));
        }
        stats.setUsersByRole(roleMap);

        return stats;
    }

    @Transactional(readOnly = true)
    public List<User> getAllUsers() {
        return userRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt"));
    }

    @Transactional(readOnly = true)
    public Page<ResearchContentResponse> getPendingApprovals(int page, int size) {
        return researchRepository.findByStatus(ApprovalStatus.PENDING_APPROVAL,
                PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt")))
                .map(ResearchContentResponse::fromEntity);
    }

    @Transactional(readOnly = true)
    public Page<ResearchContentResponse> getAllContentForManagement(int page, int size) {
        return researchRepository.findAll(PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt")))
                .map(ResearchContentResponse::fromEntity);
    }

    @Transactional
    public void updateUserRole(Long userId, RoleName newRole) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));
        user.setRole(newRole);
        userRepository.save(user);
    }
}
