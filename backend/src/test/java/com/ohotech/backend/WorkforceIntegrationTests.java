package com.ohotech.backend;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import com.ohotech.backend.entity.AttendanceSession;
import com.ohotech.backend.entity.EmployeeProfile;
import com.ohotech.backend.entity.Role;
import com.ohotech.backend.entity.User;
import com.ohotech.backend.repository.AttendanceSessionRepository;
import com.ohotech.backend.repository.EmployeeProfileRepository;
import com.ohotech.backend.repository.UserRepository;
import com.ohotech.backend.security.JwtTokenProvider;
import com.ohotech.backend.service.WorkforceService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Map;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@Transactional
class WorkforceIntegrationTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtTokenProvider tokenProvider;

    @Autowired
    private WorkforceService workforceService;

    @Autowired
    private AttendanceSessionRepository attendanceSessionRepository;

    @Autowired
    private EmployeeProfileRepository employeeProfileRepository;

    private final ObjectMapper objectMapper = new ObjectMapper().registerModule(new JavaTimeModule());

    private User adminUser;
    private String adminToken;

    @BeforeEach
    void setupAdmin() {
        adminUser = userRepository.save(User.builder()
                .name("Workforce Admin")
                .email("wf_admin_" + UUID.randomUUID().toString().substring(0, 6) + "@ohotech.com")
                .passwordHash(passwordEncoder.encode("AdminPass123!"))
                .role(Role.ROLE_ADMIN)
                .enabled(true)
                .emailVerified(true)
                .phoneVerified(true)
                .failedLoginAttempts(0)
                .build());
        adminToken = tokenProvider.generateTokenFromUserId(adminUser.getId());
    }

    @Test
    void fullDigitalMarketingWorkforceLifecycleAndSecurity() throws Exception {
        // 1. Create Digital Marketing Team
        MvcResult teamRes = mockMvc.perform(post("/api/admin/workforce/teams")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "name", "Digital Marketing Team",
                                "slug", "digital-marketing-team",
                                "description", "Performance marketing, SEO, and content campaigns"
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Digital Marketing Team"))
                .andReturn();
        long teamId = objectMapper.readTree(teamRes.getResponse().getContentAsString()).get("id").asLong();

        // 2. Create Employee 1 with Invitation
        String emp1Email = "dm_exec_" + UUID.randomUUID().toString().substring(0, 6) + "@ohotech.com";
        MvcResult emp1Res = mockMvc.perform(post("/api/admin/workforce/employees")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "name", "Aarav Sharma",
                                "email", emp1Email,
                                "teamId", teamId,
                                "designation", "SEO & Content Specialist",
                                "joiningDate", "2026-12-20",
                                "sendInvitation", true
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.employee.status").value("INVITATION_PENDING"))
                .andReturn();
        JsonNode emp1Json = objectMapper.readTree(emp1Res.getResponse().getContentAsString());
        long emp1ProfileId = emp1Json.get("employee").get("id").asLong();
        long emp1UserId = emp1Json.get("employee").get("userId").asLong();
        String inviteToken = emp1Json.get("invitationToken").asText();

        // 3. Employee 1 accepts invitation & activates account
        mockMvc.perform(post("/api/workforce/invitations/accept")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "token", inviteToken,
                                "password", "EmployeePass123!"
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("ACTIVE"));

        // 4. Employee 1 logs in -> Attendance session opens automatically
        MvcResult loginRes = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "username", emp1Email,
                                "password", "EmployeePass123!"
                        ))))
                .andExpect(status().isOk())
                .andReturn();
        String emp1Token = objectMapper.readTree(loginRes.getResponse().getContentAsString())
                .get("data").get("accessToken").asText();

        // 5. Employee 1 records login location (GRANTED)
        MvcResult locRes = mockMvc.perform(post("/api/employee/attendance/login-location")
                        .header("Authorization", "Bearer " + emp1Token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "status", "GRANTED",
                                "latitude", 20.2961,
                                "longitude", 85.8245,
                                "accuracyMeters", 18.5
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.loginLocationStatus").value("GRANTED"))
                .andReturn();
        long sessionId = objectMapper.readTree(locRes.getResponse().getContentAsString()).get("id").asLong();

        // 6. Admin assigns task to Employee 1
        MvcResult taskRes = mockMvc.perform(post("/api/admin/workforce/tasks")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "title", "Q4 Trackora Landing SEO Audit",
                                "description", "Audit meta tags and schema markup",
                                "teamId", teamId,
                                "assignedToUserId", emp1UserId,
                                "priority", "HIGH",
                                "dueAt", Instant.now().plus(2, ChronoUnit.DAYS).toString()
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("ASSIGNED"))
                .andReturn();
        long taskId = objectMapper.readTree(taskRes.getResponse().getContentAsString()).get("id").asLong();

        // 7. Employee cannot self-approve task status
        mockMvc.perform(patch("/api/employee/tasks/" + taskId + "/status")
                        .header("Authorization", "Bearer " + emp1Token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("status", "APPROVED"))))
                .andExpect(status().isForbidden());

        // 8. Employee acknowledges, starts, and submits deliverable
        mockMvc.perform(patch("/api/employee/tasks/" + taskId + "/status")
                        .header("Authorization", "Bearer " + emp1Token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("status", "IN_PROGRESS"))))
                .andExpect(status().isOk());

        MvcResult subRes = mockMvc.perform(post("/api/employee/tasks/" + taskId + "/submit")
                        .header("Authorization", "Bearer " + emp1Token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "summary", "Completed full SEO audit report",
                                "deliverableUrl", "https://ohotechn.com/trackora"
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("PENDING_REVIEW"))
                .andReturn();
        long submissionId = objectMapper.readTree(subRes.getResponse().getContentAsString()).get("id").asLong();

        // 9. Admin approves submission
        mockMvc.perform(post("/api/admin/workforce/submissions/" + submissionId + "/review")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "approved", true,
                                "comment", "Approved for Q4 release"
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("APPROVED"));

        // 10. Three-scope Note Privacy Enforcement
        mockMvc.perform(post("/api/employee/notes")
                        .header("Authorization", "Bearer " + emp1Token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "scope", "PRIVATE_EMPLOYEE",
                                "title", "Personal Focus",
                                "content", "Private employee reminder"
                        ))))
                .andExpect(status().isOk());

        // Employee cannot create ADMIN_INTERNAL note
        mockMvc.perform(post("/api/employee/notes")
                        .header("Authorization", "Bearer " + emp1Token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "scope", "ADMIN_INTERNAL",
                                "content", "Attempted internal note"
                        ))))
                .andExpect(status().isForbidden());

        // Admin cannot see Employee 1's PRIVATE_EMPLOYEE note
        MvcResult adminNotesRes = mockMvc.perform(get("/api/admin/workforce/notes")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andReturn();
        assertFalse(adminNotesRes.getResponse().getContentAsString().contains("Private employee reminder"));

        // Employee cannot access Admin endpoints
        mockMvc.perform(get("/api/admin/workforce/employees")
                        .header("Authorization", "Bearer " + emp1Token))
                .andExpect(status().isForbidden());

        // 11. Offer Letter: validation, approval, issue, PDF download & acceptance
        mockMvc.perform(post("/api/admin/workforce/offers")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "employeeProfileId", emp1ProfileId,
                                "roleTitle", "",
                                "teamName", "Digital Marketing Team"
                        ))))
                .andExpect(status().isBadRequest());

        MvcResult offerRes = mockMvc.perform(post("/api/admin/workforce/offers")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "employeeProfileId", emp1ProfileId,
                                "roleTitle", "SEO & Content Specialist",
                                "teamName", "Digital Marketing Team",
                                "employmentType", "FULL_TIME",
                                "joiningDate", "2026-12-20",
                                "compensationSummary", "INR 6,00,000 per annum",
                                "workLocation", "Bhubaneswar / Hybrid",
                                "signatoryName", "Director HR",
                                "signatoryTitle", "Authorized Signatory"
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("DRAFT"))
                .andReturn();
        long offerId = objectMapper.readTree(offerRes.getResponse().getContentAsString()).get("id").asLong();

        // Unissued offer PDF is denied to employee
        mockMvc.perform(get("/api/employee/offers/" + offerId + "/pdf")
                        .header("Authorization", "Bearer " + emp1Token))
                .andExpect(status().isForbidden());

        mockMvc.perform(post("/api/admin/workforce/offers/" + offerId + "/approve")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("APPROVED"));

        mockMvc.perform(post("/api/admin/workforce/offers/" + offerId + "/issue")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("ISSUED"));

        MvcResult pdfRes = mockMvc.perform(get("/api/employee/offers/" + offerId + "/pdf")
                        .header("Authorization", "Bearer " + emp1Token))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_PDF))
                .andReturn();
        String pdfHeader = new String(pdfRes.getResponse().getContentAsByteArray(), 0, 5, StandardCharsets.US_ASCII);
        assertEquals("%PDF-", pdfHeader);

        mockMvc.perform(post("/api/employee/offers/" + offerId + "/respond")
                        .header("Authorization", "Bearer " + emp1Token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "accepted", true,
                                "responseNote", "Excited to join!"
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("ACCEPTED"));

        // 12. Employee explicit logout & attendance correction request
        mockMvc.perform(post("/api/employee/attendance/logout")
                        .header("Authorization", "Bearer " + emp1Token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("status", "DENIED"))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("CLOSED"))
                .andExpect(jsonPath("$.logoutLocationStatus").value("DENIED"));

        MvcResult crRes = mockMvc.perform(post("/api/employee/attendance/corrections")
                        .header("Authorization", "Bearer " + emp1Token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "attendanceSessionId", sessionId,
                                "requestedLogoutAt", Instant.now().plus(1, ChronoUnit.HOURS).toString(),
                                "reason", "Browser tab closed before clicking logout"
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("PENDING"))
                .andReturn();
        long correctionId = objectMapper.readTree(crRes.getResponse().getContentAsString()).get("id").asLong();

        mockMvc.perform(post("/api/admin/workforce/attendance/corrections/" + correctionId + "/review")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "approved", true,
                                "comment", "Verified via daily work update"
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("APPROVED"));

        // 13. CSV Export check
        MvcResult csvRes = mockMvc.perform(get("/api/admin/workforce/attendance/export.csv")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andReturn();
        assertTrue(csvRes.getResponse().getContentAsString().contains("SessionID,EmployeeName"));
    }

    @Test
    void attendanceDuplicateLogoutIsIdempotentAndSessionExpiryDoesNotFabricateLogout() throws Exception {
        String empEmail = "att_emp_" + UUID.randomUUID().toString().substring(0, 6) + "@ohotech.com";
        MvcResult empRes = mockMvc.perform(post("/api/admin/workforce/employees")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "name", "Riya Verma",
                                "email", empEmail,
                                "sendInvitation", true
                        ))))
                .andExpect(status().isOk())
                .andReturn();
        JsonNode empJson = objectMapper.readTree(empRes.getResponse().getContentAsString());
        String inviteToken = empJson.get("invitationToken").asText();
        long userId = empJson.get("employee").get("userId").asLong();

        // Single-use invite: first succeeds, second fails
        mockMvc.perform(post("/api/workforce/invitations/accept")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("token", inviteToken, "password", "Pass1234!"))))
                .andExpect(status().isOk());
        mockMvc.perform(post("/api/workforce/invitations/accept")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("token", inviteToken, "password", "Pass1234!"))))
                .andExpect(status().isBadRequest());

        MvcResult loginRes = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("username", empEmail, "password", "Pass1234!"))))
                .andExpect(status().isOk())
                .andReturn();
        String empToken = objectMapper.readTree(loginRes.getResponse().getContentAsString()).get("data").get("accessToken").asText();

        // Explicit logout
        MvcResult firstLogout = mockMvc.perform(post("/api/employee/attendance/logout")
                        .header("Authorization", "Bearer " + empToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("status", "UNAVAILABLE"))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("CLOSED"))
                .andExpect(jsonPath("$.logoutReason").value("EXPLICIT_LOGOUT"))
                .andReturn();
        String firstLogoutAt = objectMapper.readTree(firstLogout.getResponse().getContentAsString()).get("logoutAt").asText();

        // Duplicate logout must be idempotent and NOT overwrite logoutAt
        MvcResult secondLogout = mockMvc.perform(post("/api/employee/attendance/logout")
                        .header("Authorization", "Bearer " + empToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("status", "DENIED"))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("CLOSED"))
                .andReturn();
        assertEquals(firstLogoutAt, objectMapper.readTree(secondLogout.getResponse().getContentAsString()).get("logoutAt").asText());

        // Stale session expiry must mark EXPIRED without fabricating logoutAt
        User empUser = userRepository.findById(userId).orElseThrow();
        AttendanceSession stale = workforceService.recordLoginSession(empUser, "TestBrowser");
        assertNotNull(stale);
        stale.setLoginAt(Instant.now().minus(2, ChronoUnit.DAYS));
        attendanceSessionRepository.save(stale);

        int expired = workforceService.expireStaleSessions(Instant.now().minus(1, ChronoUnit.DAYS));
        assertTrue(expired >= 1);
        AttendanceSession reloaded = attendanceSessionRepository.findById(stale.getId()).orElseThrow();
        assertEquals(AttendanceSession.SessionStatus.EXPIRED, reloaded.getStatus());
        assertEquals(AttendanceSession.LogoutReason.SESSION_EXPIRED, reloaded.getLogoutReason());
        assertNull(reloaded.getLogoutAt());
    }

    @Test
    void crossEmployeeIsolationAndSuspendedUserJwtRevocation() throws Exception {
        // Create Employee A and Employee B
        String emailA = "emp_a_" + UUID.randomUUID().toString().substring(0, 6) + "@ohotech.com";
        String emailB = "emp_b_" + UUID.randomUUID().toString().substring(0, 6) + "@ohotech.com";

        JsonNode empA = objectMapper.readTree(mockMvc.perform(post("/api/admin/workforce/employees")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("name", "Emp A", "email", emailA, "sendInvitation", true))))
                .andExpect(status().isOk()).andReturn().getResponse().getContentAsString());
        JsonNode empB = objectMapper.readTree(mockMvc.perform(post("/api/admin/workforce/employees")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("name", "Emp B", "email", emailB, "sendInvitation", true))))
                .andExpect(status().isOk()).andReturn().getResponse().getContentAsString());

        mockMvc.perform(post("/api/workforce/invitations/accept").contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(Map.of("token", empA.get("invitationToken").asText(), "password", "Pass1234!"))))
                .andExpect(status().isOk());
        mockMvc.perform(post("/api/workforce/invitations/accept").contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(Map.of("token", empB.get("invitationToken").asText(), "password", "Pass1234!"))))
                .andExpect(status().isOk());

        long userIdA = empA.get("employee").get("userId").asLong();
        long profileIdA = empA.get("employee").get("id").asLong();
        String tokenA = tokenProvider.generateTokenFromUserId(userIdA);
        String tokenB = tokenProvider.generateTokenFromUserId(empB.get("employee").get("userId").asLong());

        // Task assigned to A cannot be viewed/updated/submitted by B
        long taskAId = objectMapper.readTree(mockMvc.perform(post("/api/admin/workforce/tasks")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("title", "Task for A", "assignedToUserId", userIdA))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.overdue").value(false))
                .andReturn().getResponse().getContentAsString()).get("id").asLong();

        mockMvc.perform(get("/api/employee/tasks/" + taskAId + "/submissions").header("Authorization", "Bearer " + tokenB))
                .andExpect(status().isForbidden());
        mockMvc.perform(patch("/api/employee/tasks/" + taskAId + "/status").header("Authorization", "Bearer " + tokenB)
                        .contentType(MediaType.APPLICATION_JSON).content(objectMapper.writeValueAsString(Map.of("status", "IN_PROGRESS"))))
                .andExpect(status().isForbidden());

        // Offer issued to A cannot be downloaded or responded to by B
        long offerAId = objectMapper.readTree(mockMvc.perform(post("/api/admin/workforce/offers")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "employeeProfileId", profileIdA,
                                "roleTitle", "SEO Lead",
                                "teamName", "Digital Marketing Team",
                                "employmentType", "FULL_TIME",
                                "joiningDate", "2026-12-25",
                                "compensationSummary", "INR 7,00,000 p.a.",
                                "workLocation", "Bhubaneswar",
                                "signatoryName", "HR Director",
                                "signatoryTitle", "Director"
                        ))))
                .andExpect(status().isOk()).andReturn().getResponse().getContentAsString()).get("id").asLong();
        mockMvc.perform(post("/api/admin/workforce/offers/" + offerAId + "/approve").header("Authorization", "Bearer " + adminToken)).andExpect(status().isOk());
        mockMvc.perform(post("/api/admin/workforce/offers/" + offerAId + "/issue").header("Authorization", "Bearer " + adminToken)).andExpect(status().isOk());

        mockMvc.perform(get("/api/employee/offers/" + offerAId + "/pdf").header("Authorization", "Bearer " + tokenB))
                .andExpect(status().isForbidden());
        mockMvc.perform(post("/api/employee/offers/" + offerAId + "/respond").header("Authorization", "Bearer " + tokenB)
                        .contentType(MediaType.APPLICATION_JSON).content(objectMapper.writeValueAsString(Map.of("accepted", true))))
                .andExpect(status().isForbidden());

        // Suspending Employee A immediately blocks their existing JWT
        mockMvc.perform(put("/api/admin/workforce/employees/" + profileIdA)
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("status", "SUSPENDED"))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("SUSPENDED"));

        mockMvc.perform(get("/api/employee/tasks").header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void locationValidationAndDailyUpdatesAndTaskRevisionCycle() throws Exception {
        String email = "rev_emp_" + UUID.randomUUID().toString().substring(0, 6) + "@ohotech.com";
        JsonNode emp = objectMapper.readTree(mockMvc.perform(post("/api/admin/workforce/employees")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("name", "Kiran Das", "email", email, "sendInvitation", true))))
                .andExpect(status().isOk()).andReturn().getResponse().getContentAsString());

        mockMvc.perform(post("/api/workforce/invitations/accept").contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(Map.of("token", emp.get("invitationToken").asText(), "password", "Pass1234!"))))
                .andExpect(status().isOk());

        long userId = emp.get("employee").get("userId").asLong();
        String empToken = tokenProvider.generateTokenFromUserId(userId);
        workforceService.recordLoginSession(userRepository.findById(userId).orElseThrow(), "Chrome");

        // Invalid latitude (> 90) rejected with 400
        mockMvc.perform(post("/api/employee/attendance/login-location")
                        .header("Authorization", "Bearer " + empToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("status", "GRANTED", "latitude", 120.0, "longitude", 85.0))))
                .andExpect(status().isBadRequest());

        // Task revision cycle: submit -> request changes without comment (400) -> request changes with comment -> resubmit -> approve
        long taskId = objectMapper.readTree(mockMvc.perform(post("/api/admin/workforce/tasks")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("title", "Ad Copy Draft", "assignedToUserId", userId))))
                .andExpect(status().isOk()).andReturn().getResponse().getContentAsString()).get("id").asLong();

        long sub1Id = objectMapper.readTree(mockMvc.perform(post("/api/employee/tasks/" + taskId + "/submit")
                        .header("Authorization", "Bearer " + empToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("summary", "First draft"))))
                .andExpect(status().isOk()).andReturn().getResponse().getContentAsString()).get("id").asLong();

        mockMvc.perform(post("/api/admin/workforce/submissions/" + sub1Id + "/review")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("approved", false, "comment", ""))))
                .andExpect(status().isBadRequest());

        mockMvc.perform(post("/api/admin/workforce/submissions/" + sub1Id + "/review")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("approved", false, "comment", "Add CTA metrics"))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("CHANGES_REQUESTED"));

        // Daily work update + admin review
        long dailyId = objectMapper.readTree(mockMvc.perform(post("/api/employee/daily-updates")
                        .header("Authorization", "Bearer " + empToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("accomplishments", "Drafted 5 ad creatives", "hoursWorked", 7.5))))
                .andExpect(status().isOk()).andReturn().getResponse().getContentAsString()).get("id").asLong();

        mockMvc.perform(post("/api/admin/workforce/daily-updates/" + dailyId + "/review")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("comment", "Good progress"))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.adminReviewComment").value("Good progress"));
    }

    @Test
    void duplicatePendingSubmissionIsRejectedAndOfferLifecycleSupportsSubmitDeclineWithdraw() throws Exception {
        String email = "state_emp_" + UUID.randomUUID().toString().substring(0, 6) + "@ohotech.com";
        JsonNode emp = objectMapper.readTree(mockMvc.perform(post("/api/admin/workforce/employees")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("name", "Meera Nair", "email", email, "sendInvitation", true))))
                .andExpect(status().isOk()).andReturn().getResponse().getContentAsString());

        mockMvc.perform(post("/api/workforce/invitations/accept").contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(Map.of("token", emp.get("invitationToken").asText(), "password", "Pass1234!"))))
                .andExpect(status().isOk());

        long userId = emp.get("employee").get("userId").asLong();
        long profileId = emp.get("employee").get("id").asLong();
        String empToken = tokenProvider.generateTokenFromUserId(userId);

        long taskId = objectMapper.readTree(mockMvc.perform(post("/api/admin/workforce/tasks")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("title", "Landing Copy", "assignedToUserId", userId))))
                .andExpect(status().isOk()).andReturn().getResponse().getContentAsString()).get("id").asLong();

        // Employee cannot bypass submission via PATCH /status SUBMITTED
        mockMvc.perform(patch("/api/employee/tasks/" + taskId + "/status")
                        .header("Authorization", "Bearer " + empToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("status", "SUBMITTED"))))
                .andExpect(status().isForbidden());

        long sub1Id = objectMapper.readTree(mockMvc.perform(post("/api/employee/tasks/" + taskId + "/submit")
                        .header("Authorization", "Bearer " + empToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("summary", "Initial copy"))))
                .andExpect(status().isOk()).andReturn().getResponse().getContentAsString()).get("id").asLong();

        // Duplicate pending submission must fail with 400
        mockMvc.perform(post("/api/employee/tasks/" + taskId + "/submit")
                        .header("Authorization", "Bearer " + empToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("summary", "Duplicate copy"))))
                .andExpect(status().isBadRequest());

        // Admin requests changes -> employee resubmits -> admin approves
        mockMvc.perform(post("/api/admin/workforce/submissions/" + sub1Id + "/review")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("approved", false, "comment", "Refine headline"))))
                .andExpect(status().isOk());

        long sub2Id = objectMapper.readTree(mockMvc.perform(post("/api/employee/tasks/" + taskId + "/submit")
                        .header("Authorization", "Bearer " + empToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("summary", "Updated copy with refined headline"))))
                .andExpect(status().isOk()).andReturn().getResponse().getContentAsString()).get("id").asLong();

        mockMvc.perform(post("/api/admin/workforce/submissions/" + sub2Id + "/review")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("approved", true, "comment", "Approved"))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("APPROVED"));

        // Offer lifecycle: DRAFT -> AWAITING_APPROVAL -> APPROVED -> ISSUED -> DECLINED + withdraw draft
        long offer1Id = objectMapper.readTree(mockMvc.perform(post("/api/admin/workforce/offers")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "employeeProfileId", profileId,
                                "roleTitle", "Content Strategist",
                                "teamName", "Digital Marketing Team",
                                "employmentType", "FULL_TIME",
                                "joiningDate", "2027-01-05",
                                "compensationSummary", "INR 5,50,000 p.a.",
                                "workLocation", "Remote",
                                "signatoryName", "HR Director",
                                "signatoryTitle", "Director"
                        ))))
                .andExpect(status().isOk()).andReturn().getResponse().getContentAsString()).get("id").asLong();

        mockMvc.perform(post("/api/admin/workforce/offers/" + offer1Id + "/submit").header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk()).andExpect(jsonPath("$.status").value("AWAITING_APPROVAL"));
        mockMvc.perform(post("/api/admin/workforce/offers/" + offer1Id + "/approve").header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk()).andExpect(jsonPath("$.status").value("APPROVED"));
        mockMvc.perform(post("/api/admin/workforce/offers/" + offer1Id + "/issue").header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk()).andExpect(jsonPath("$.status").value("ISSUED"));
        mockMvc.perform(post("/api/employee/offers/" + offer1Id + "/respond")
                        .header("Authorization", "Bearer " + empToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("accepted", false, "responseNote", "Declining offer"))))
                .andExpect(status().isOk()).andExpect(jsonPath("$.status").value("DECLINED"));

        long offer2Id = objectMapper.readTree(mockMvc.perform(post("/api/admin/workforce/offers")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "employeeProfileId", profileId,
                                "roleTitle", "Content Strategist",
                                "teamName", "Digital Marketing Team",
                                "employmentType", "FULL_TIME",
                                "joiningDate", "2027-01-10",
                                "compensationSummary", "INR 5,50,000 p.a.",
                                "workLocation", "Remote",
                                "signatoryName", "HR Director",
                                "signatoryTitle", "Director"
                        ))))
                .andExpect(status().isOk()).andReturn().getResponse().getContentAsString()).get("id").asLong();
        mockMvc.perform(post("/api/admin/workforce/offers/" + offer2Id + "/withdraw")
                        .header("Authorization", "Bearer " + adminToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("reason", "Position paused"))))
                .andExpect(status().isOk()).andExpect(jsonPath("$.status").value("WITHDRAWN"));
    }
}
