package com.subbiah.interiors;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import dev.samstevens.totp.code.DefaultCodeGenerator;
import dev.samstevens.totp.code.HashingAlgorithm;
import dev.samstevens.totp.time.SystemTimeProvider;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class SecurityAndAuthIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private MongoTemplate mongoTemplate;

    @BeforeEach
    void resetAuthTestState() {
        mongoTemplate.dropCollection("admin_mfa");
        mongoTemplate.dropCollection("admin_recovery_codes");
        mongoTemplate.dropCollection("refresh_tokens");
    }

    @Test
    void publicEndpointsAreAccessibleAndAdminEndpointsAreProtected() throws Exception {
        mockMvc.perform(get("/api/v1/public/services?division=INTERIOR"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].division").value("INTERIOR"));

        mockMvc.perform(get("/api/v1/public/services?division=FURNITURE"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].division").value("FURNITURE"));

        mockMvc.perform(get("/api/v1/admin/dashboard"))
            .andExpect(status().isForbidden());
    }

    @Test
    void publicEnquirySubmissionValidatesAndPersists() throws Exception {
        String validBody = """
            {
              "fullName": "Karthik Rajan",
              "phone": "+91 9876543210",
              "email": "karthik@example.com",
              "propertyType": "Residential Home",
              "serviceDivision": "FURNITURE",
              "serviceRequirement": "Venga Wood Bed",
              "location": "Thoothukudi",
              "budgetRange": "₹2L – ₹5L",
              "message": "Looking for a custom king-size Venga wood bed with storage."
            }
            """;

        mockMvc.perform(post("/api/v1/public/enquiries")
                .contentType(MediaType.APPLICATION_JSON)
                .content(validBody))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.id").isNotEmpty());
    }

    @Test
    void fullAdminLoginMfaEnrollmentRecoveryCodeSingleUseAndUploadGuard() throws Exception {
        // 1. Invalid credentials rejected
        mockMvc.perform(post("/api/v1/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"testadmin@subbiahinteriors.example\",\"password\":\"wrong\"}"))
            .andExpect(status().isUnauthorized());

        // 2. Valid credentials when MFA is not activated issue access token directly
        MvcResult loginRes = mockMvc.perform(post("/api/v1/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"testadmin@subbiahinteriors.example\",\"password\":\"TestPassword!2026\"}"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.mfaRequired").value(false))
            .andExpect(jsonPath("$.accessToken").isNotEmpty())
            .andExpect(jsonPath("$.role").value("ADMIN"))
            .andReturn();

        String accessToken = objectMapper.readTree(loginRes.getResponse().getContentAsString())
            .get("accessToken").asText();

        // 3. Admin activates MFA inside the panel -> get TOTP secret
        MvcResult setupRes = mockMvc.perform(post("/api/v1/admin/mfa/setup")
                .header("Authorization", "Bearer " + accessToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.otpauthUri").isNotEmpty())
            .andReturn();

        String secret = objectMapper.readTree(setupRes.getResponse().getContentAsString())
            .get("secret").asText();

        // 4. Generate valid 6-digit TOTP code and verify setup inside panel
        DefaultCodeGenerator generator = new DefaultCodeGenerator(HashingAlgorithm.SHA1, 6);
        long bucket = Math.floorDiv(new SystemTimeProvider().getTime(), 30L);
        String totpCode = generator.generate(secret, bucket);

        MvcResult verifySetupRes = mockMvc.perform(post("/api/v1/admin/mfa/verify-setup")
                .header("Authorization", "Bearer " + accessToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"code\":\"" + totpCode + "\"}"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.mfaEnabled").value(true))
            .andReturn();

        JsonNode authJson = objectMapper.readTree(verifySetupRes.getResponse().getContentAsString());
        String recoveryCode = authJson.get("recoveryCodes").get(0).asText();
        assertThat(authJson.get("recoveryCodes").size()).isEqualTo(8);

        // 5. Authorized admin can access dashboard
        mockMvc.perform(get("/api/v1/admin/dashboard")
                .header("Authorization", "Bearer " + accessToken))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.totalServices").isNumber());

        // 6. Malicious upload rejected
        MockMultipartFile badFile = new MockMultipartFile(
            "file", "payload.html", "text/html", "<script>alert(1)</script>".getBytes()
        );
        mockMvc.perform(multipart("/api/v1/admin/media/upload")
                .file(badFile)
                .header("Authorization", "Bearer " + accessToken))
            .andExpect(status().isBadRequest());

        // 7. Second login uses MFA challenge + recovery code once, second use rejected
        MvcResult login2 = mockMvc.perform(post("/api/v1/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"testadmin@subbiahinteriors.example\",\"password\":\"TestPassword!2026\"}"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.mfaSetupRequired").value(false))
            .andReturn();
        String challenge2 = objectMapper.readTree(login2.getResponse().getContentAsString())
            .get("mfaChallengeToken").asText();

        mockMvc.perform(post("/api/v1/auth/mfa/verify")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"mfaChallengeToken\":\"" + challenge2 + "\",\"code\":\"" + recoveryCode + "\"}"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.accessToken").isNotEmpty());

        mockMvc.perform(post("/api/v1/auth/mfa/verify")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"mfaChallengeToken\":\"" + challenge2 + "\",\"code\":\"" + recoveryCode + "\"}"))
            .andExpect(status().isUnauthorized());
    }
}
