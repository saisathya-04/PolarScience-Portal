package com.polarscience.portal.controller;

import com.polarscience.portal.dto.ResearchContentResponse;
import com.polarscience.portal.service.BookmarkService;
import com.polarscience.portal.service.ResearchContentService;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class UserController {

    private final BookmarkService bookmarkService;
    private final ResearchContentService researchService;

    public UserController(BookmarkService bookmarkService, ResearchContentService researchService) {
        this.bookmarkService = bookmarkService;
        this.researchService = researchService;
    }

    @GetMapping("/user/bookmarks")
    public ResponseEntity<List<ResearchContentResponse>> getBookmarks() {
        return ResponseEntity.ok(bookmarkService.getUserBookmarks());
    }

    @PostMapping("/user/bookmarks/{id}/toggle")
    public ResponseEntity<Map<String, Object>> toggleBookmark(@PathVariable Long id) {
        boolean bookmarked = bookmarkService.toggleBookmark(id);
        return ResponseEntity.ok(Map.of(
                "bookmarked", bookmarked,
                "message", bookmarked ? "Added to bookmarks" : "Removed from bookmarks"
        ));
    }

    @GetMapping("/user/bookmarks/{id}/check")
    public ResponseEntity<Map<String, Boolean>> checkBookmark(@PathVariable Long id) {
        boolean bookmarked = bookmarkService.isBookmarked(id);
        return ResponseEntity.ok(Map.of("bookmarked", bookmarked));
    }

    @GetMapping("/researcher/my-research")
    public ResponseEntity<Page<ResearchContentResponse>> getMyResearch(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(researchService.getMyResearch(page, size));
    }
}
