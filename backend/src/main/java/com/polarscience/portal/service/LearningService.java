package com.polarscience.portal.service;

import com.polarscience.portal.dto.LearningResourceDto;
import com.polarscience.portal.entity.LearningResource;
import com.polarscience.portal.enums.DifficultyLevel;
import com.polarscience.portal.enums.LearningCategory;
import com.polarscience.portal.enums.PolarRegion;
import com.polarscience.portal.enums.ResearchArea;
import com.polarscience.portal.exception.ResourceNotFoundException;
import com.polarscience.portal.repository.LearningResourceRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class LearningService {

    private final LearningResourceRepository learningRepository;

    public LearningService(LearningResourceRepository learningRepository) {
        this.learningRepository = learningRepository;
    }

    @Transactional(readOnly = true)
    public Page<LearningResourceDto> searchLearning(
            String query,
            LearningCategory category,
            DifficultyLevel level,
            PolarRegion region,
            ResearchArea researchArea,
            int page,
            int size) {

        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));
        String searchParam = (query != null && !query.trim().isEmpty()) ? query.trim() : null;

        Page<LearningResource> resources = learningRepository.searchLearning(
                searchParam, category, level, region, researchArea, pageable
        );

        return resources.map(LearningResourceDto::fromEntity);
    }

    @Transactional
    public LearningResourceDto getById(Long id) {
        LearningResource resource = learningRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Learning resource not found with id: " + id));
        resource.setViewsCount(resource.getViewsCount() + 1);
        learningRepository.save(resource);
        return LearningResourceDto.fromEntity(resource);
    }

    @Transactional(readOnly = true)
    public List<LearningResourceDto> getByCategory(LearningCategory category) {
        return learningRepository.findByCategory(category)
                .stream().map(LearningResourceDto::fromEntity).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<LearningResourceDto> getByLevel(DifficultyLevel level) {
        return learningRepository.findByLevel(level)
                .stream().map(LearningResourceDto::fromEntity).collect(Collectors.toList());
    }

    @Transactional
    public LearningResourceDto createResource(LearningResourceDto dto) {
        LearningResource resource = new LearningResource();
        resource.setTitle(dto.getTitle());
        resource.setCategory(dto.getCategory());
        resource.setLevel(dto.getLevel());
        resource.setSummary(dto.getSummary());
        resource.setFullContent(dto.getFullContent());
        resource.setKeyPoints(dto.getKeyPoints());
        resource.setDidYouKnow(dto.getDidYouKnow());
        resource.setVideoUrl(dto.getVideoUrl());
        resource.setThumbnailUrl(dto.getThumbnailUrl());
        resource.setReadTimeMinutes(dto.getReadTimeMinutes() != null ? dto.getReadTimeMinutes() : 5);
        resource.setRegion(dto.getRegion());
        resource.setResearchArea(dto.getResearchArea());

        LearningResource saved = learningRepository.save(resource);
        return LearningResourceDto.fromEntity(saved);
    }
}
