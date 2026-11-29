package com.polarscience.portal.controller;

import com.polarscience.portal.dto.AdminDashboardStatsDto;
import com.polarscience.portal.dto.ResearchContentResponse;
import com.polarscience.portal.entity.User;
import com.polarscience.portal.enums.RoleName;
import com.polarscience.portal.service.AdminService;
import com.polarscience.portal.service.ResearchContentService;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final AdminService adminService;
    private final ResearchContentService researchService;

    public AdminController(AdminService adminService, ResearchContentService researchService) {
        this.adminService = adminService;
        this.researchService = researchService;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<AdminDashboardStatsDto> getDashboardStats() {
        return ResponseEntity.ok(adminService.getDashboardStats());
    }

    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(adminService.getAllUsers());
    }

    @PutMapping("/users/{id}/role")
    public ResponseEntity<Map<String, String>> updateUserRole(
            @PathVariable Long id,
            @RequestParam RoleName role) {
        adminService.updateUserRole(id, role);
        return ResponseEntity.ok(Map.of("message", "User role updated successfully to " + role));
    }

    @GetMapping("/approvals")
    public ResponseEntity<Page<ResearchContentResponse>> getPendingApprovals(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        return ResponseEntity.ok(adminService.getPendingApprovals(page, size));
    }

    @PostMapping("/content/{id}/approve")
    public ResponseEntity<ResearchContentResponse> approveContent(@PathVariable Long id) {
        return ResponseEntity.ok(researchService.approveContent(id));
    }

    @PostMapping("/content/{id}/reject")
    public ResponseEntity<ResearchContentResponse> rejectContent(
            @PathVariable Long id,
            @RequestBody(required = false) Map<String, String> body) {
        String reason = (body != null && body.containsKey("reason")) ? body.get("reason") : "Does not meet scientific publication standards";
        return ResponseEntity.ok(researchService.rejectContent(id, reason));
    }

    @GetMapping("/content")
    public ResponseEntity<Page<ResearchContentResponse>> getAllContent(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "15") int size) {
        return ResponseEntity.ok(adminService.getAllContentForManagement(page, size));
    }
}
