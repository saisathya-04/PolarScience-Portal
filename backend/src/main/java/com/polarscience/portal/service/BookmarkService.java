package com.polarscience.portal.service;

import com.polarscience.portal.dto.ResearchContentResponse;
import com.polarscience.portal.entity.Bookmark;
import com.polarscience.portal.entity.ResearchContent;
import com.polarscience.portal.entity.User;
import com.polarscience.portal.exception.BadRequestException;
import com.polarscience.portal.exception.ResourceNotFoundException;
import com.polarscience.portal.repository.BookmarkRepository;
import com.polarscience.portal.repository.ResearchContentRepository;
import com.polarscience.portal.repository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class BookmarkService {

    private final BookmarkRepository bookmarkRepository;
    private final ResearchContentRepository researchRepository;
    private final UserRepository userRepository;

    public BookmarkService(BookmarkRepository bookmarkRepository,
                           ResearchContentRepository researchRepository,
                           UserRepository userRepository) {
        this.bookmarkRepository = bookmarkRepository;
        this.researchRepository = researchRepository;
        this.userRepository = userRepository;
    }

    private User getCurrentUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated() || auth.getName().equals("anonymousUser")) {
            throw new BadRequestException("User must be authenticated");
        }
        return userRepository.findByUsername(auth.getName())
                .orElseThrow(() -> new BadRequestException("User record not found"));
    }

    @Transactional
    public boolean toggleBookmark(Long researchId) {
        User user = getCurrentUser();
        ResearchContent research = researchRepository.findById(researchId)
                .orElseThrow(() -> new ResourceNotFoundException("Research content not found: " + researchId));

        if (bookmarkRepository.existsByUserIdAndResearchContentId(user.getId(), researchId)) {
            bookmarkRepository.deleteByUserIdAndResearchContentId(user.getId(), researchId);
            return false; // removed
        } else {
            Bookmark bookmark = new Bookmark(user, research);
            bookmarkRepository.save(bookmark);
            return true; // bookmarked
        }
    }

    @Transactional(readOnly = true)
    public boolean isBookmarked(Long researchId) {
        try {
            User user = getCurrentUser();
            return bookmarkRepository.existsByUserIdAndResearchContentId(user.getId(), researchId);
        } catch (Exception e) {
            return false;
        }
    }

    @Transactional(readOnly = true)
    public List<ResearchContentResponse> getUserBookmarks() {
        User user = getCurrentUser();
        List<Bookmark> bookmarks = bookmarkRepository.findByUserIdOrderByCreatedAtDesc(user.getId());
        return bookmarks.stream()
                .map(b -> ResearchContentResponse.fromEntity(b.getResearchContent()))
                .collect(Collectors.toList());
    }
}
