package com.polarscience.portal;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.polarscience.portal.dto.AISimplifyRequest;
import com.polarscience.portal.dto.AISummaryRequest;
import com.polarscience.portal.dto.AuthRequest;
import com.polarscience.portal.dto.RegisterRequest;
import com.polarscience.portal.enums.DifficultyLevel;
import com.polarscience.portal.enums.RoleName;
import com.polarscience.portal.enums.TargetAudience;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
public class PolarscienceApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void contextLoads() {
    }

    @Test
    void testLoginSuccess() throws Exception {
        AuthRequest loginReq = new AuthRequest("admin", "Admin@123");

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(loginReq)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token", notNullValue()))
                .andExpect(jsonPath("$.role", is("ROLE_ADMIN")))
                .andExpect(jsonPath("$.username", is("admin")));
    }

    @Test
    void testRegisterNewStudent() throws Exception {
        String testUser = "scholar_" + System.currentTimeMillis();
        RegisterRequest registerReq = new RegisterRequest();
        registerReq.setUsername(testUser);
        registerReq.setEmail(testUser + "@university.ac.in");
        registerReq.setPassword("Password@123");
        registerReq.setFullName("Test Scholar");
        registerReq.setRole(RoleName.ROLE_STUDENT);
        registerReq.setInstitution("Delhi University");

        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(registerReq)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token", notNullValue()))
                .andExpect(jsonPath("$.role", is("ROLE_STUDENT")));
    }

    @Test
    void testSearchResearchContent() throws Exception {
        // Search for "Antarctic temperature" as highlighted in the master demo scenario
        mockMvc.perform(get("/api/research")
                        .param("q", "Antarctic temperature")
                        .accept(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content", not(empty())))
                .andExpect(jsonPath("$.content[0].title", containsStringIgnoringCase("Antarctic")));
    }

    @Test
    void testGlobalSearch() throws Exception {
        mockMvc.perform(get("/api/search")
                        .param("q", "ice")
                        .accept(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.research", notNullValue()))
                .andExpect(jsonPath("$.media", notNullValue()))
                .andExpect(jsonPath("$.learning", notNullValue()));
    }

    @Test
    void testMediaGallery() throws Exception {
        mockMvc.perform(get("/api/media")
                        .accept(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content", not(empty())))
                .andExpect(jsonPath("$.content[0].mediaUrl", notNullValue()));
    }

    @Test
    void testLearningResources() throws Exception {
        mockMvc.perform(get("/api/learning")
                        .accept(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content", not(empty())))
                .andExpect(jsonPath("$.content[0].summary", notNullValue()));
    }

    @Test
    void testAISummary() throws Exception {
        AISummaryRequest req = new AISummaryRequest(
                "Antarctic temperature telemetry collected at Maitri Station indicates warming anomalies and fast-ice retreat.",
                null,
                "Antarctic Expedition Report 2026"
        );

        mockMvc.perform(post("/api/ai/summarize")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.executiveSummary", notNullValue()))
                .andExpect(jsonPath("$.keyFindings", not(empty())));
    }

    @Test
    void testAISimplify() throws Exception {
        AISimplifyRequest req = new AISimplifyRequest();
        req.setText("Cryospheric surface albedo feedback modulates planetary radiative equilibrium.");
        req.setTargetAudience(TargetAudience.SCHOOL_STUDENT);
        req.setDifficulty(DifficultyLevel.BEGINNER);

        mockMvc.perform(post("/api/ai/simplify")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.topic", notNullValue()))
                .andExpect(jsonPath("$.simpleExplanation", notNullValue()))
                .andExpect(jsonPath("$.didYouKnow", notNullValue()));
    }

    @Test
    void testQuizzesAndAttempts() throws Exception {
        mockMvc.perform(get("/api/quiz")
                        .accept(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", not(empty())))
                .andExpect(jsonPath("$[0].questions", not(empty())));
    }

    @Test
    void testUnauthorizedAdminAccessDenied() throws Exception {
        mockMvc.perform(get("/api/admin/dashboard"))
                .andExpect(status().isForbidden());
    }

    @Test
    void testAuthorizedAdminDashboard() throws Exception {
        // Authenticate admin first
        AuthRequest loginReq = new AuthRequest("admin", "Admin@123");
        MvcResult loginResult = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(loginReq)))
                .andExpect(status().isOk())
                .andReturn();

        String responseBody = loginResult.getResponse().getContentAsString();
        String token = objectMapper.readTree(responseBody).get("token").asText();

        mockMvc.perform(get("/api/admin/dashboard")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalReports", greaterThanOrEqualTo(10)))
                .andExpect(jsonPath("$.totalDatasets", greaterThanOrEqualTo(8)))
                .andExpect(jsonPath("$.totalUsers", greaterThanOrEqualTo(4)));
    }
}
