package com.polarscience.portal.controller;

import com.polarscience.portal.dto.MediaContentDto;
import com.polarscience.portal.enums.MediaType;
import com.polarscience.portal.enums.PolarRegion;
import com.polarscience.portal.enums.ResearchArea;
import com.polarscience.portal.service.MediaContentService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/media")
public class MediaContentController {

    private final MediaContentService mediaService;

    public MediaContentController(MediaContentService mediaService) {
        this.mediaService = mediaService;
    }

    @GetMapping
    public ResponseEntity<Page<MediaContentDto>> getMedia(
            @RequestParam(required = false) String q,
            @RequestParam(required = false) MediaType mediaType,
            @RequestParam(required = false) PolarRegion region,
            @RequestParam(required = false) ResearchArea researchArea,
            @RequestParam(required = false) Integer year,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "16") int size) {

        return ResponseEntity.ok(mediaService.searchMedia(q, mediaType, region, researchArea, year, page, size));
    }

    @GetMapping("/{id}")
    public ResponseEntity<MediaContentDto> getMediaById(@PathVariable Long id) {
        return ResponseEntity.ok(mediaService.getById(id));
    }

    @PostMapping
    public ResponseEntity<MediaContentDto> createMedia(@Valid @RequestBody MediaContentDto dto) {
        return ResponseEntity.ok(mediaService.createMedia(dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteMedia(@PathVariable Long id) {
        mediaService.deleteMedia(id);
        return ResponseEntity.ok(Map.of("message", "Media deleted successfully"));
    }
}
