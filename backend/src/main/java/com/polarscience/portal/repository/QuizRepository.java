package com.polarscience.portal.repository;

import com.polarscience.portal.entity.Quiz;
import com.polarscience.portal.enums.DifficultyLevel;
import com.polarscience.portal.enums.TargetAudience;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface QuizRepository extends JpaRepository<Quiz, Long> {
    List<Quiz> findByTargetAudience(TargetAudience targetAudience);
    List<Quiz> findByDifficulty(DifficultyLevel difficulty);
    Optional<Quiz> findByRelatedResearchId(Long relatedResearchId);
}
