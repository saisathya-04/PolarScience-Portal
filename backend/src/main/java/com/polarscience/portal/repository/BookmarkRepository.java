package com.polarscience.portal.repository;

import com.polarscience.portal.entity.Bookmark;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BookmarkRepository extends JpaRepository<Bookmark, Long> {
    List<Bookmark> findByUserIdOrderByCreatedAtDesc(Long userId);
    Optional<Bookmark> findByUserIdAndResearchContentId(Long userId, Long researchContentId);
    boolean existsByUserIdAndResearchContentId(Long userId, Long researchContentId);
    void deleteByUserIdAndResearchContentId(Long userId, Long researchContentId);
}
