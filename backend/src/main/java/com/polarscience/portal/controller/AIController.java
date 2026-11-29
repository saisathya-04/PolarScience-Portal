package com.polarscience.portal.controller;

import com.polarscience.portal.dto.*;
import com.polarscience.portal.service.StorageService;
import com.polarscience.portal.service.ai.AIContentManager;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

@RestController
@RequestMapping("/api/ai")
public class AIController {

    private final AIContentManager aiContentManager;
    private final StorageService storageService;

    public AIController(AIContentManager aiContentManager, StorageService storageService) {
        this.aiContentManager = aiContentManager;
        this.storageService = storageService;
    }

    @PostMapping("/summarize")
    public ResponseEntity<AISummaryResponse> summarize(@Valid @RequestBody AISummaryRequest request) {
        return ResponseEntity.ok(aiContentManager.summarize(request));
    }

    @PostMapping("/simplify")
    public ResponseEntity<AISimplifyResponse> simplify(@Valid @RequestBody AISimplifyRequest request) {
        return ResponseEntity.ok(aiContentManager.simplify(request));
    }

    @PostMapping("/article")
    public ResponseEntity<AIArticleResponse> generateArticle(@Valid @RequestBody AIArticleRequest request) {
        return ResponseEntity.ok(aiContentManager.generateArticle(request));
    }

    @PostMapping("/quiz")
    public ResponseEntity<AIQuizResponse> generateQuiz(@Valid @RequestBody AIQuizRequest request) {
        return ResponseEntity.ok(aiContentManager.generateQuiz(request));
    }

    @PostMapping("/social")
    public ResponseEntity<AISocialResponse> generateSocial(@Valid @RequestBody AISocialRequest request) {
        return ResponseEntity.ok(aiContentManager.generateSocial(request));
    }

    @PostMapping("/upload-and-extract")
    public ResponseEntity<Map<String, Object>> uploadAndExtract(@RequestParam("file") MultipartFile file) {
        String fileUrl = storageService.storeFile(file);
        String extractedText = storageService.extractText(file);

        return ResponseEntity.ok(Map.of(
                "fileName", file.getOriginalFilename() != null ? file.getOriginalFilename() : "document",
                "fileUrl", fileUrl,
                "fileSize", file.getSize(),
                "extractedText", extractedText
        ));
    }
}
