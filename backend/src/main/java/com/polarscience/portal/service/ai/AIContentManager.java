package com.polarscience.portal.service.ai;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.polarscience.portal.dto.*;
import com.polarscience.portal.entity.AIContentLog;
import com.polarscience.portal.entity.User;
import com.polarscience.portal.exception.BadRequestException;
import com.polarscience.portal.repository.AIContentLogRepository;
import com.polarscience.portal.repository.ResearchContentRepository;
import com.polarscience.portal.repository.UserRepository;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
public class AIContentManager implements AIService {

    private final AIService mockAIService;
    private final AIService geminiAIService;
    private final AIContentLogRepository logRepository;
    private final ResearchContentRepository researchRepository;
    private final UserRepository userRepository;
    private final ObjectMapper objectMapper;

    @Value("${app.ai.provider:mock}")
    private String provider;

    public AIContentManager(
            @Qualifier("mockAIService") AIService mockAIService,
            @Qualifier("geminiAIService") AIService geminiAIService,
            AIContentLogRepository logRepository,
            ResearchContentRepository researchRepository,
            UserRepository userRepository) {
        this.mockAIService = mockAIService;
        this.geminiAIService = geminiAIService;
        this.logRepository = logRepository;
        this.researchRepository = researchRepository;
        this.userRepository = userRepository;
        this.objectMapper = new ObjectMapper();
    }

    private AIService getActiveProvider() {
        if ("gemini".equalsIgnoreCase(provider)) {
            return geminiAIService;
        }
        return mockAIService;
    }

    private User getCurrentUser() {
        try {
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            if (auth != null && auth.isAuthenticated() && !auth.getName().equals("anonymousUser")) {
                return userRepository.findByUsername(auth.getName()).orElse(null);
            }
        } catch (Exception ignored) {
        }
        return null;
    }

    private void resolveTextFromResearchId(AISummaryRequest request) {
        if ((request.getText() == null || request.getText().isBlank()) && request.getResearchId() != null) {
            researchRepository.findById(request.getResearchId()).ifPresent(rc -> {
                request.setTitle(rc.getTitle());
                request.setText(rc.getExtractedText() != null && !rc.getExtractedText().isBlank() 
                        ? rc.getExtractedText() 
                        : rc.getDescription());
            });
        }
    }

    @Override
    public AISummaryResponse summarize(AISummaryRequest request) {
        if (request == null) {
            throw new BadRequestException("Summary request is required");
        }
        resolveTextFromResearchId(request);
        AISummaryResponse response = getActiveProvider().summarize(request);
        try {
            String json = objectMapper.writeValueAsString(response);
            logRepository.save(new AIContentLog("SUMMARY", request.getTitle(), 
                    request.getText() != null && request.getText().length() > 200 ? request.getText().substring(0, 200) : request.getText(), 
                    json, getCurrentUser()));
        } catch (Exception ignored) {}
        return response;
    }

    @Override
    public AISimplifyResponse simplify(AISimplifyRequest request) {
        if (request == null) {
            throw new BadRequestException("Simplify request is required");
        }
        if ((request.getText() == null || request.getText().isBlank()) && request.getResearchId() != null) {
            researchRepository.findById(request.getResearchId()).ifPresent(rc -> {
                request.setText(rc.getExtractedText() != null && !rc.getExtractedText().isBlank() 
                        ? rc.getExtractedText() 
                        : rc.getDescription());
            });
        }
        AISimplifyResponse response = getActiveProvider().simplify(request);
        try {
            String json = objectMapper.writeValueAsString(response);
            logRepository.save(new AIContentLog("SIMPLIFY", response.getTopic(), 
                    request.getText() != null && request.getText().length() > 200 ? request.getText().substring(0, 200) : request.getText(), 
                    json, getCurrentUser()));
        } catch (Exception ignored) {}
        return response;
    }

    @Override
    public AIArticleResponse generateArticle(AIArticleRequest request) {
        if (request == null) {
            throw new BadRequestException("Article request is required");
        }
        if ((request.getText() == null || request.getText().isBlank()) && request.getResearchId() != null) {
            researchRepository.findById(request.getResearchId()).ifPresent(rc -> {
                request.setTopic(rc.getTitle());
                request.setText(rc.getExtractedText() != null && !rc.getExtractedText().isBlank() 
                        ? rc.getExtractedText() 
                        : rc.getDescription());
            });
        }
        AIArticleResponse response = getActiveProvider().generateArticle(request);
        try {
            String json = objectMapper.writeValueAsString(response);
            logRepository.save(new AIContentLog("ARTICLE", response.getTitle(), 
                    request.getText() != null && request.getText().length() > 200 ? request.getText().substring(0, 200) : request.getText(), 
                    json, getCurrentUser()));
        } catch (Exception ignored) {}
        return response;
    }

    @Override
    public AIQuizResponse generateQuiz(AIQuizRequest request) {
        if (request == null) {
            throw new BadRequestException("Quiz request is required");
        }
        if ((request.getText() == null || request.getText().isBlank()) && request.getResearchId() != null) {
            researchRepository.findById(request.getResearchId()).ifPresent(rc -> {
                request.setText(rc.getExtractedText() != null && !rc.getExtractedText().isBlank() 
                        ? rc.getExtractedText() 
                        : rc.getDescription());
            });
        }
        AIQuizResponse response = getActiveProvider().generateQuiz(request);
        try {
            String json = objectMapper.writeValueAsString(response);
            logRepository.save(new AIContentLog("QUIZ", response.getQuizTitle(), 
                    request.getText() != null && request.getText().length() > 200 ? request.getText().substring(0, 200) : request.getText(), 
                    json, getCurrentUser()));
        } catch (Exception ignored) {}
        return response;
    }

    @Override
    public AISocialResponse generateSocial(AISocialRequest request) {
        if (request == null) {
            throw new BadRequestException("Social request is required");
        }
        if ((request.getText() == null || request.getText().isBlank()) && request.getResearchId() != null) {
            researchRepository.findById(request.getResearchId()).ifPresent(rc -> {
                request.setText(rc.getTitle() + " - " + rc.getDescription());
            });
        }
        AISocialResponse response = getActiveProvider().generateSocial(request);
        try {
            String json = objectMapper.writeValueAsString(response);
            logRepository.save(new AIContentLog("SOCIAL", response.getPlatform() + ": " + response.getCardTitle(), 
                    request.getText() != null && request.getText().length() > 200 ? request.getText().substring(0, 200) : request.getText(), 
                    json, getCurrentUser()));
        } catch (Exception ignored) {}
        return response;
    }
}
