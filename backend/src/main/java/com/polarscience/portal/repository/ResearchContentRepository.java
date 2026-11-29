package com.polarscience.portal.repository;

import com.polarscience.portal.entity.ResearchContent;
import com.polarscience.portal.enums.ApprovalStatus;
import com.polarscience.portal.enums.ContentType;
import com.polarscience.portal.enums.PolarRegion;
import com.polarscience.portal.enums.ResearchArea;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ResearchContentRepository extends JpaRepository<ResearchContent, Long>, JpaSpecificationExecutor<ResearchContent> {

    Page<ResearchContent> findByStatus(ApprovalStatus status, Pageable pageable);

    Optional<ResearchContent> findByIdAndStatus(Long id, ApprovalStatus status);

    Page<ResearchContent> findByUploaderId(Long uploaderId, Pageable pageable);

    Page<ResearchContent> findByStatusAndContentType(ApprovalStatus status, ContentType contentType, Pageable pageable);

    List<ResearchContent> findTop6ByStatusOrderByCreatedAtDesc(ApprovalStatus status);

    List<ResearchContent> findTop4ByStatusOrderByViewsCountDesc(ApprovalStatus status);

    @Query("SELECT r FROM ResearchContent r WHERE r.status = :status AND " +
           "(:query IS NULL OR LOWER(r.title) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(r.description) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(r.keywords) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(r.author) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(r.institution) LIKE LOWER(CONCAT('%', :query, '%'))) AND " +
           "(:region IS NULL OR r.region = :region) AND " +
           "(:contentType IS NULL OR r.contentType = :contentType) AND " +
           "(:researchArea IS NULL OR r.researchArea = :researchArea) AND " +
           "(:year IS NULL OR r.year = :year)")
    Page<ResearchContent> searchWithFilters(
            @Param("query") String query,
            @Param("region") PolarRegion region,
            @Param("contentType") ContentType contentType,
            @Param("researchArea") ResearchArea researchArea,
            @Param("year") Integer year,
            @Param("status") ApprovalStatus status,
            Pageable pageable
    );

    long countByContentTypeAndStatus(ContentType contentType, ApprovalStatus status);

    long countByRegionAndStatus(PolarRegion region, ApprovalStatus status);

    long countByResearchAreaAndStatus(ResearchArea researchArea, ApprovalStatus status);

    long countByStatus(ApprovalStatus status);

    List<ResearchContent> findByRegionAndStatusAndIdNot(PolarRegion region, ApprovalStatus status, Long id, Pageable pageable);
}
