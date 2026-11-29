package com.polarscience.portal.repository;

import com.polarscience.portal.entity.AIContentLog;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AIContentLogRepository extends JpaRepository<AIContentLog, Long> {
    List<AIContentLog> findTop10ByOrderByCreatedAtDesc();
    Page<AIContentLog> findByUserIdOrderByCreatedAtDesc(Long userId, Pageable pageable);
    long countByPromptType(String promptType);
}
