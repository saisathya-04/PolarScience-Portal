package com.polarscience.portal.dto;

import java.util.List;

public class AISocialResponse {
    private String platform;
    private String caption;
    private String shortDescription;
    private List<String> hashtags;
    private String callToAction;
    
    // Social card preview metadata
    private String cardTitle;
    private String cardSubtitle;
    private String cardFact;
    private String cardBadge;
    private String cardThemeColor;

    public AISocialResponse() {
    }

    public String getPlatform() {
        return platform;
    }

    public void setPlatform(String platform) {
        this.platform = platform;
    }

    public String getCaption() {
        return caption;
    }

    public void setCaption(String caption) {
        this.caption = caption;
    }

    public String getShortDescription() {
        return shortDescription;
    }

    public void setShortDescription(String shortDescription) {
        this.shortDescription = shortDescription;
    }

    public List<String> getHashtags() {
        return hashtags;
    }

    public void setHashtags(List<String> hashtags) {
        this.hashtags = hashtags;
    }

    public String getCallToAction() {
        return callToAction;
    }

    public void setCallToAction(String callToAction) {
        this.callToAction = callToAction;
    }

    public String getCardTitle() {
        return cardTitle;
    }

    public void setCardTitle(String cardTitle) {
        this.cardTitle = cardTitle;
    }

    public String getCardSubtitle() {
        return cardSubtitle;
    }

    public void setCardSubtitle(String cardSubtitle) {
        this.cardSubtitle = cardSubtitle;
    }

    public String getCardFact() {
        return cardFact;
    }

    public void setCardFact(String cardFact) {
        this.cardFact = cardFact;
    }

    public String getCardBadge() {
        return cardBadge;
    }

    public void setCardBadge(String cardBadge) {
        this.cardBadge = cardBadge;
    }

    public String getCardThemeColor() {
        return cardThemeColor;
    }

    public void setCardThemeColor(String cardThemeColor) {
        this.cardThemeColor = cardThemeColor;
    }
}
