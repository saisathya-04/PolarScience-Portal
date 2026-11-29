package com.polarscience.portal.controller;

import com.polarscience.portal.dto.LearningResourceDto;
import com.polarscience.portal.enums.DifficultyLevel;
import com.polarscience.portal.enums.LearningCategory;
import com.polarscience.portal.enums.PolarRegion;
import com.polarscience.portal.enums.ResearchArea;
import com.polarscience.portal.service.LearningService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/learning")
public class LearningController {

    private final LearningService learningService;

    public LearningController(LearningService learningService) {
        this.learningService = learningService;
    }

    @GetMapping
    public ResponseEntity<Page<LearningResourceDto>> getLearningResources(
            @RequestParam(required = false) String q,
            @RequestParam(required = false) LearningCategory category,
            @RequestParam(required = false) DifficultyLevel level,
            @RequestParam(required = false) PolarRegion region,
            @RequestParam(required = false) ResearchArea researchArea,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size) {

        return ResponseEntity.ok(learningService.searchLearning(q, category, level, region, researchArea, page, size));
    }

    @GetMapping("/{id}")
    public ResponseEntity<LearningResourceDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(learningService.getById(id));
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<List<LearningResourceDto>> getByCategory(@PathVariable LearningCategory category) {
        return ResponseEntity.ok(learningService.getByCategory(category));
    }

    @GetMapping("/level/{level}")
    public ResponseEntity<List<LearningResourceDto>> getByLevel(@PathVariable DifficultyLevel level) {
        return ResponseEntity.ok(learningService.getByLevel(level));
    }

    @PostMapping
    public ResponseEntity<LearningResourceDto> createResource(@Valid @RequestBody LearningResourceDto dto) {
        return ResponseEntity.ok(learningService.createResource(dto));
    }
}
