package com.polarscience.portal.repository;

import com.polarscience.portal.entity.LearningResource;
import com.polarscience.portal.enums.DifficultyLevel;
import com.polarscience.portal.enums.LearningCategory;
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
public interface LearningResourceRepository extends JpaRepository<LearningResource, Long> {

    @Query("SELECT l FROM LearningResource l WHERE " +
           "(:query IS NULL OR LOWER(l.title) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(l.summary) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(l.keyPoints) LIKE LOWER(CONCAT('%', :query, '%'))) AND " +
           "(:category IS NULL OR l.category = :category) AND " +
           "(:level IS NULL OR l.level = :level) AND " +
           "(:region IS NULL OR l.region = :region) AND " +
           "(:researchArea IS NULL OR l.researchArea = :researchArea)")
    Page<LearningResource> searchLearning(
            @Param("query") String query,
            @Param("category") LearningCategory category,
            @Param("level") DifficultyLevel level,
            @Param("region") PolarRegion region,
            @Param("researchArea") ResearchArea researchArea,
            Pageable pageable
    );

    List<LearningResource> findByCategory(LearningCategory category);

    List<LearningResource> findByLevel(DifficultyLevel level);
}
