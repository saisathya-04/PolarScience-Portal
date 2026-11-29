package com.polarscience.portal.service;

import org.springframework.web.multipart.MultipartFile;

public interface StorageService {
    String storeFile(MultipartFile file);
    String extractText(MultipartFile file);
    void deleteFile(String fileUrl);
}
