package com.polarscience.portal.repository;

import com.polarscience.portal.entity.MediaContent;
import com.polarscience.portal.enums.ApprovalStatus;
import com.polarscience.portal.enums.MediaType;
import com.polarscience.portal.enums.PolarRegion;
import com.polarscience.portal.enums.ResearchArea;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MediaContentRepository extends JpaRepository<MediaContent, Long> {

    Page<MediaContent> findByStatus(ApprovalStatus status, Pageable pageable);

    Page<MediaContent> findByStatusAndMediaType(ApprovalStatus status, MediaType mediaType, Pageable pageable);

    @Query("SELECT m FROM MediaContent m WHERE m.status = :status AND " +
           "(:query IS NULL OR LOWER(m.title) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(m.description) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(m.author) LIKE LOWER(CONCAT('%', :query, '%'))) AND " +
           "(:mediaType IS NULL OR m.mediaType = :mediaType) AND " +
           "(:region IS NULL OR m.region = :region) AND " +
           "(:researchArea IS NULL OR m.researchArea = :researchArea) AND " +
           "(:year IS NULL OR m.year = :year)")
    Page<MediaContent> searchMedia(
            @Param("query") String query,
            @Param("mediaType") MediaType mediaType,
            @Param("region") PolarRegion region,
            @Param("researchArea") ResearchArea researchArea,
            @Param("year") Integer year,
            @Param("status") ApprovalStatus status,
            Pageable pageable
    );

    long countByMediaTypeAndStatus(MediaType mediaType, ApprovalStatus status);

    long countByStatus(ApprovalStatus status);

    List<MediaContent> findTop4ByStatusAndRegion(ApprovalStatus status, PolarRegion region);
}
