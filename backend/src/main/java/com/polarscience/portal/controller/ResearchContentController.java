package com.polarscience.portal.controller;

import com.polarscience.portal.dto.ResearchContentRequest;
import com.polarscience.portal.dto.ResearchContentResponse;
import com.polarscience.portal.enums.ContentType;
import com.polarscience.portal.enums.PolarRegion;
import com.polarscience.portal.enums.ResearchArea;
import com.polarscience.portal.service.ResearchContentService;
import com.polarscience.portal.service.StorageService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/research")
public class ResearchContentController {

    private final ResearchContentService researchService;
    private final StorageService storageService;

    public ResearchContentController(ResearchContentService researchService, StorageService storageService) {
        this.researchService = researchService;
        this.storageService = storageService;
    }

    @GetMapping
    public ResponseEntity<Page<ResearchContentResponse>> getResearch(
            @RequestParam(required = false) String q,
            @RequestParam(required = false) PolarRegion region,
            @RequestParam(required = false) ContentType contentType,
            @RequestParam(required = false) ResearchArea researchArea,
            @RequestParam(required = false) Integer year,
            @RequestParam(required = false, defaultValue = "newest") String sort,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size) {

        return ResponseEntity.ok(researchService.searchResearch(q, region, contentType, researchArea, year, sort, page, size));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ResearchContentResponse> getResearchById(@PathVariable Long id) {
        return ResponseEntity.ok(researchService.getById(id));
    }

    @GetMapping("/{id}/related")
    public ResponseEntity<List<ResearchContentResponse>> getRelatedContent(@PathVariable Long id) {
        return ResponseEntity.ok(researchService.getRelatedContent(id));
    }

    @PostMapping("/{id}/download")
    public ResponseEntity<Map<String, String>> incrementDownload(@PathVariable Long id) {
        researchService.incrementDownloadCount(id);
        return ResponseEntity.ok(Map.of("message", "Download counted"));
    }

    @GetMapping("/featured")
    public ResponseEntity<List<ResearchContentResponse>> getFeatured() {
        return ResponseEntity.ok(researchService.getFeaturedResearch());
    }

    @GetMapping("/latest")
    public ResponseEntity<List<ResearchContentResponse>> getLatest() {
        return ResponseEntity.ok(researchService.getLatestResearch());
    }

    @PostMapping
    public ResponseEntity<ResearchContentResponse> createResearch(@Valid @RequestBody ResearchContentRequest request) {
        return ResponseEntity.ok(researchService.createResearch(request));
    }

    @PostMapping("/upload")
    public ResponseEntity<Map<String, Object>> uploadFile(@RequestParam("file") MultipartFile file) {
        String fileUrl = storageService.storeFile(file);
        String extractedText = storageService.extractText(file);

        return ResponseEntity.ok(Map.of(
                "fileUrl", fileUrl,
                "fileName", file.getOriginalFilename() != null ? file.getOriginalFilename() : "document.pdf",
                "fileSize", file.getSize(),
                "mimeType", file.getContentType() != null ? file.getContentType() : "application/pdf",
                "extractedText", extractedText
        ));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ResearchContentResponse> updateResearch(
            @PathVariable Long id,
            @Valid @RequestBody ResearchContentRequest request) {
        return ResponseEntity.ok(researchService.updateResearch(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteResearch(@PathVariable Long id) {
        researchService.deleteResearch(id);
        return ResponseEntity.ok(Map.of("message", "Research content deleted successfully"));
    }
}
