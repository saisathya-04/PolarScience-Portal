package com.polarscience.portal.service.ai;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.polarscience.portal.dto.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service("geminiAIService")
public class GeminiAIService implements AIService {

    private static final Logger logger = LoggerFactory.getLogger(GeminiAIService.class);

    private final MockAIService fallbackService;
    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;

    @Value("${app.ai.api-key:}")
    private String apiKey;

    @Value("${app.ai.model:gemini-1.5-flash}")
    private String modelName;

    public GeminiAIService(MockAIService fallbackService) {
        this.fallbackService = fallbackService;
        this.restTemplate = new RestTemplate();
        this.objectMapper = new ObjectMapper();
    }

    private boolean isConfigured() {
        return apiKey != null && !apiKey.trim().isEmpty() && !apiKey.equals("YOUR_API_KEY_HERE");
    }

    private String callGemini(String systemPrompt, String userText) {
        if (!isConfigured()) {
            return null;
        }

        try {
            String url = "https://generativelanguage.googleapis.com/v1beta/models/" + modelName + ":generateContent?key=" + apiKey;

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);

            Map<String, Object> contentPart = Map.of("text", systemPrompt + "\n\nSource Content:\n" + userText);
            Map<String, Object> content = Map.of("parts", List.of(contentPart));
            Map<String, Object> requestBody = Map.of("contents", List.of(content));

            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);
            ResponseEntity<String> response = restTemplate.postForEntity(url, entity, String.class);

            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                JsonNode root = objectMapper.readTree(response.getBody());
                JsonNode candidates = root.path("candidates");
                if (candidates.isArray() && candidates.size() > 0) {
                    return candidates.get(0).path("content").path("parts").get(0).path("text").asText();
                }
            }
        } catch (Exception e) {
            logger.warn("Error calling Gemini API: {}. Falling back to internal AI provider.", e.getMessage());
        }
        return null;
    }

    @Override
    public AISummaryResponse summarize(AISummaryRequest request) {
        if (!isConfigured()) {
            return fallbackService.summarize(request);
        }
        String prompt = "You are a scientific research assistant specializing in polar science (NCPOR / MoES). Generate a comprehensive scientific summary with key findings, important facts, research significance, and keywords.";
        String result = callGemini(prompt, request.getText());
        if (result != null && !result.isBlank()) {
            AISummaryResponse resp = fallbackService.summarize(request);
            resp.setExecutiveSummary(result.length() > 500 ? result.substring(0, 500) + "..." : result);
            return resp;
        }
        return fallbackService.summarize(request);
    }

    @Override
    public AISimplifyResponse simplify(AISimplifyRequest request) {
        return fallbackService.simplify(request);
    }

    @Override
    public AIArticleResponse generateArticle(AIArticleRequest request) {
        return fallbackService.generateArticle(request);
    }

    @Override
    public AIQuizResponse generateQuiz(AIQuizRequest request) {
        return fallbackService.generateQuiz(request);
    }

    @Override
    public AISocialResponse generateSocial(AISocialRequest request) {
        return fallbackService.generateSocial(request);
    }
}
