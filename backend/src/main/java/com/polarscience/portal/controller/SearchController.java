package com.polarscience.portal.controller;

import com.polarscience.portal.dto.LearningResourceDto;
import com.polarscience.portal.dto.MediaContentDto;
import com.polarscience.portal.dto.ResearchContentResponse;
import com.polarscience.portal.service.LearningService;
import com.polarscience.portal.service.MediaContentService;
import com.polarscience.portal.service.ResearchContentService;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/search")
public class SearchController {

    private final ResearchContentService researchService;
    private final MediaContentService mediaService;
    private final LearningService learningService;

    public SearchController(ResearchContentService researchService,
                            MediaContentService mediaService,
                            LearningService learningService) {
        this.researchService = researchService;
        this.mediaService = mediaService;
        this.learningService = learningService;
    }

    @GetMapping
    public ResponseEntity<Map<String, Object>> globalSearch(@RequestParam(required = false, defaultValue = "") String q) {
        String query = q.trim();

        Page<ResearchContentResponse> research = researchService.searchResearch(query, null, null, null, null, "relevant", 0, 20);
        Page<MediaContentDto> media = mediaService.searchMedia(query, null, null, null, null, 0, 12);
        Page<LearningResourceDto> learning = learningService.searchLearning(query, null, null, null, null, 0, 10);

        long totalFound = research.getTotalElements() + media.getTotalElements() + learning.getTotalElements();

        Map<String, Object> result = new HashMap<>();
        result.put("query", query);
        result.put("totalResults", totalFound);
        result.put("research", research.getContent());
        result.put("media", media.getContent());
        result.put("learning", learning.getContent());

        return ResponseEntity.ok(result);
    }
}
