package com.ohotech.backend.controller;

import com.ohotech.backend.dto.WorkforceDtos;
import com.ohotech.backend.entity.*;
import com.ohotech.backend.exception.ResourceNotFoundException;
import com.ohotech.backend.repository.UserRepository;
import com.ohotech.backend.security.UserPrincipal;
import com.ohotech.backend.service.OfferLetterService;
import com.ohotech.backend.service.WorkforceService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/workforce")
@PreAuthorize("hasAnyAuthority('ROLE_ADMIN', 'ROLE_MANAGER')")
@RequiredArgsConstructor
public class AdminWorkforceController {

    private final WorkforceService workforceService;
    private final OfferLetterService offerLetterService;
    private final UserRepository userRepository;

    private User requireActor(UserPrincipal principal) {
        return userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", principal.getId()));
    }

    // --- Teams ---
    @GetMapping("/teams")
    public ResponseEntity<List<WorkforceTeam>> listTeams() {
        return ResponseEntity.ok(workforceService.listTeams());
    }

    @PostMapping("/teams")
    public ResponseEntity<WorkforceTeam> createTeam(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody WorkforceDtos.TeamRequest req
    ) {
        return ResponseEntity.ok(workforceService.createTeam(requireActor(principal), req));
    }

    @PutMapping("/teams/{id}")
    public ResponseEntity<WorkforceTeam> updateTeam(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id,
            @Valid @RequestBody WorkforceDtos.TeamRequest req
    ) {
        return ResponseEntity.ok(workforceService.updateTeam(requireActor(principal), id, req));
    }

    // --- Employees ---
    @GetMapping("/employees")
    public ResponseEntity<List<WorkforceDtos.EmployeeView>> listEmployees(
            @RequestParam(required = false) Long teamId
    ) {
        return ResponseEntity.ok(workforceService.listEmployees(teamId));
    }

    @PostMapping("/employees")
    public ResponseEntity<Map<String, Object>> createEmployee(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody WorkforceDtos.CreateEmployeeRequest req
    ) {
        return ResponseEntity.ok(workforceService.createEmployee(requireActor(principal), req));
    }

    @PutMapping("/employees/{id}")
    public ResponseEntity<WorkforceDtos.EmployeeView> updateEmployee(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id,
            @RequestBody WorkforceDtos.UpdateEmployeeRequest req
    ) {
        return ResponseEntity.ok(workforceService.updateEmployee(requireActor(principal), id, req));
    }

    @PostMapping("/employees/{id}/revoke-sessions")
    public ResponseEntity<Map<String, String>> revokeSessions(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id
    ) {
        workforceService.revokeEmployeeSessions(requireActor(principal), id);
        return ResponseEntity.ok(Map.of("message", "Employee sessions revoked"));
    }

    // --- Attendance & Corrections ---
    @GetMapping("/attendance")
    public ResponseEntity<List<WorkforceDtos.AttendanceView>> listAttendance() {
        return ResponseEntity.ok(workforceService.listAttendanceForAdmin());
    }

    @GetMapping(value = "/attendance/export.csv", produces = "text/csv")
    public ResponseEntity<String> exportAttendanceCsv() {
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=oho-workforce-attendance.csv")
                .contentType(MediaType.parseMediaType("text/csv"))
                .body(workforceService.exportAttendanceCsv());
    }

    @GetMapping("/attendance/corrections")
    public ResponseEntity<List<WorkforceDtos.CorrectionView>> listCorrections() {
        return ResponseEntity.ok(workforceService.listCorrectionsForAdmin());
    }

    @PostMapping("/attendance/corrections/{id}/review")
    public ResponseEntity<AttendanceCorrectionRequest> reviewCorrection(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id,
            @Valid @RequestBody WorkforceDtos.ReviewDecisionRequest req
    ) {
        return ResponseEntity.ok(workforceService.reviewCorrectionRequest(requireActor(principal), id, req));
    }

    // --- Work Tasks & Submissions ---
    @GetMapping("/tasks")
    public ResponseEntity<List<WorkforceDtos.TaskView>> listTasks() {
        return ResponseEntity.ok(workforceService.listTasksForAdmin());
    }

    @PostMapping("/tasks")
    public ResponseEntity<WorkforceDtos.TaskView> createTask(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody WorkforceDtos.CreateTaskRequest req
    ) {
        return ResponseEntity.ok(workforceService.createTask(requireActor(principal), req));
    }

    @PatchMapping("/tasks/{id}/status")
    public ResponseEntity<WorkforceDtos.TaskView> updateTaskStatus(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id,
            @Valid @RequestBody WorkforceDtos.UpdateTaskStatusRequest req
    ) {
        return ResponseEntity.ok(workforceService.updateTaskStatus(requireActor(principal), id, req, true));
    }

    @GetMapping("/submissions")
    public ResponseEntity<List<WorkforceDtos.SubmissionView>> listSubmissions() {
        return ResponseEntity.ok(workforceService.listSubmissionsForAdmin());
    }

    @PostMapping("/submissions/{id}/review")
    public ResponseEntity<WorkforceDtos.SubmissionView> reviewSubmission(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id,
            @Valid @RequestBody WorkforceDtos.ReviewDecisionRequest req
    ) {
        return ResponseEntity.ok(workforceService.reviewSubmission(requireActor(principal), id, req));
    }

    // --- Notes & Daily Updates ---
    @GetMapping("/notes")
    public ResponseEntity<List<EmployeeNote>> listNotes(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(workforceService.listNotesForAdmin(principal.getId()));
    }

    @PostMapping("/notes")
    public ResponseEntity<EmployeeNote> createNote(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody WorkforceDtos.CreateNoteRequest req
    ) {
        return ResponseEntity.ok(workforceService.createNote(requireActor(principal), req, true));
    }

    @GetMapping("/daily-updates")
    public ResponseEntity<List<DailyWorkUpdate>> listDailyUpdates() {
        return ResponseEntity.ok(workforceService.listDailyUpdatesForAdmin());
    }

    @PostMapping("/daily-updates/{id}/review")
    public ResponseEntity<DailyWorkUpdate> reviewDailyUpdate(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id,
            @Valid @RequestBody WorkforceDtos.ReviewDailyUpdateRequest req
    ) {
        return ResponseEntity.ok(workforceService.reviewDailyUpdate(requireActor(principal), id, req));
    }

    // --- Offer Letters ---
    @GetMapping("/offers")
    public ResponseEntity<List<OfferLetter>> listOffers() {
        return ResponseEntity.ok(offerLetterService.listAllForAdmin());
    }

    @PostMapping("/offers")
    public ResponseEntity<OfferLetter> createOffer(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody WorkforceDtos.CreateOfferLetterRequest req
    ) {
        return ResponseEntity.ok(offerLetterService.createDraft(requireActor(principal), req));
    }

    @PostMapping("/offers/{id}/submit")
    public ResponseEntity<OfferLetter> submitOffer(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id
    ) {
        return ResponseEntity.ok(offerLetterService.submitForApproval(requireActor(principal), id));
    }

    @PostMapping("/offers/{id}/approve")
    public ResponseEntity<OfferLetter> approveOffer(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id
    ) {
        return ResponseEntity.ok(offerLetterService.approveOffer(requireActor(principal), id));
    }

    @PostMapping("/offers/{id}/issue")
    public ResponseEntity<OfferLetter> issueOffer(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id
    ) {
        return ResponseEntity.ok(offerLetterService.issueOffer(requireActor(principal), id));
    }

    @PostMapping("/offers/{id}/withdraw")
    public ResponseEntity<OfferLetter> withdrawOffer(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id,
            @RequestBody(required = false) Map<String, String> body
    ) {
        String reason = body != null ? body.getOrDefault("reason", "") : "";
        return ResponseEntity.ok(offerLetterService.withdrawOffer(requireActor(principal), id, reason));
    }

    @GetMapping(value = "/offers/{id}/pdf", produces = MediaType.APPLICATION_PDF_VALUE)
    public ResponseEntity<byte[]> downloadOfferPdf(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id
    ) {
        byte[] pdf = offerLetterService.renderOfferPdf(requireActor(principal), id, true);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=offer-letter-" + id + ".pdf")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdf);
    }
}
