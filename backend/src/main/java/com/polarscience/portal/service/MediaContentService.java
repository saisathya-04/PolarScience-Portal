package com.polarscience.portal.service;

import com.polarscience.portal.dto.MediaContentDto;
import com.polarscience.portal.entity.MediaContent;
import com.polarscience.portal.enums.ApprovalStatus;
import com.polarscience.portal.enums.MediaType;
import com.polarscience.portal.enums.PolarRegion;
import com.polarscience.portal.enums.ResearchArea;
import com.polarscience.portal.exception.ResourceNotFoundException;
import com.polarscience.portal.repository.MediaContentRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class MediaContentService {

    private final MediaContentRepository mediaRepository;

    public MediaContentService(MediaContentRepository mediaRepository) {
        this.mediaRepository = mediaRepository;
    }

    @Transactional(readOnly = true)
    public Page<MediaContentDto> searchMedia(
            String query,
            MediaType mediaType,
            PolarRegion region,
            ResearchArea researchArea,
            Integer year,
            int page,
            int size) {

        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));
        String searchParam = (query != null && !query.trim().isEmpty()) ? query.trim() : null;

        Page<MediaContent> mediaPage = mediaRepository.searchMedia(
                searchParam, mediaType, region, researchArea, year, ApprovalStatus.APPROVED, pageable
        );

        return mediaPage.map(MediaContentDto::fromEntity);
    }

    @Transactional
    public MediaContentDto getById(Long id) {
        MediaContent media = mediaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Media not found with id: " + id));
        media.setViewsCount(media.getViewsCount() + 1);
        mediaRepository.save(media);
        return MediaContentDto.fromEntity(media);
    }

    @Transactional
    public MediaContentDto createMedia(MediaContentDto dto) {
        MediaContent media = new MediaContent();
        media.setTitle(dto.getTitle());
        media.setDescription(dto.getDescription());
        media.setMediaType(dto.getMediaType());
        media.setRegion(dto.getRegion());
        media.setResearchArea(dto.getResearchArea());
        media.setYear(dto.getYear());
        media.setAuthor(dto.getAuthor() != null ? dto.getAuthor() : "MoES / NCPOR Media Dissemination Unit");
        media.setInstitution(dto.getInstitution() != null ? dto.getInstitution() : "NCPOR");
        media.setMediaUrl(dto.getMediaUrl());
        media.setThumbnailUrl(dto.getThumbnailUrl());
        media.setDuration(dto.getDuration());
        media.setResolution(dto.getResolution());
        media.setStatus(ApprovalStatus.APPROVED);

        MediaContent saved = mediaRepository.save(media);
        return MediaContentDto.fromEntity(saved);
    }

    @Transactional
    public void deleteMedia(Long id) {
        MediaContent media = mediaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Media not found with id: " + id));
        mediaRepository.delete(media);
    }
}
