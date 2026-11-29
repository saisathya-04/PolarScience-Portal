package com.polarscience.portal.service.ai;

import com.polarscience.portal.dto.*;

public interface AIService {
    AISummaryResponse summarize(AISummaryRequest request);
    AISimplifyResponse simplify(AISimplifyRequest request);
    AIArticleResponse generateArticle(AIArticleRequest request);
    AIQuizResponse generateQuiz(AIQuizRequest request);
    AISocialResponse generateSocial(AISocialRequest request);
}
