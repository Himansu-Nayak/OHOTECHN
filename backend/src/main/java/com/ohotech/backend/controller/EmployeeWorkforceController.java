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

@RestController
@RequestMapping("/api/employee")
@PreAuthorize("hasAnyAuthority('ROLE_EMPLOYEE', 'ROLE_MANAGER', 'ROLE_ADMIN')")
@RequiredArgsConstructor
public class EmployeeWorkforceController {

    private final WorkforceService workforceService;
    private final OfferLetterService offerLetterService;
    private final UserRepository userRepository;

    private User requireActor(UserPrincipal principal) {
        return userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", principal.getId()));
    }

    @GetMapping("/profile")
    public ResponseEntity<WorkforceDtos.EmployeeView> getMyProfile(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(workforceService.getEmployeeProfileByUserId(principal.getId()));
    }

    // --- Attendance & Location ---
    @GetMapping("/attendance")
    public ResponseEntity<List<WorkforceDtos.AttendanceView>> listMyAttendance(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(workforceService.listAttendanceForEmployee(principal.getId()));
    }

    @PostMapping("/attendance/login-location")
    public ResponseEntity<AttendanceSession> recordLoginLocation(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody WorkforceDtos.LocationSnapshotRequest req
    ) {
        return ResponseEntity.ok(workforceService.recordLoginLocation(requireActor(principal), req));
    }

    @PostMapping("/attendance/logout")
    public ResponseEntity<AttendanceSession> recordLogout(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestBody(required = false) WorkforceDtos.LocationSnapshotRequest req
    ) {
        return ResponseEntity.ok(workforceService.recordLogoutSession(requireActor(principal), req));
    }

    @GetMapping("/attendance/corrections")
    public ResponseEntity<List<WorkforceDtos.CorrectionView>> listMyCorrections(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(workforceService.listCorrectionsForEmployee(principal.getId()));
    }

    @PostMapping("/attendance/corrections")
    public ResponseEntity<AttendanceCorrectionRequest> submitCorrection(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody WorkforceDtos.CorrectionRequestPayload req
    ) {
        return ResponseEntity.ok(workforceService.submitCorrectionRequest(requireActor(principal), req));
    }

    // --- Tasks ---
    @GetMapping("/tasks")
    public ResponseEntity<List<WorkforceDtos.TaskView>> listMyTasks(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(workforceService.listTasksForEmployee(principal.getId()));
    }

    @PatchMapping("/tasks/{id}/status")
    public ResponseEntity<WorkforceDtos.TaskView> updateMyTaskStatus(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id,
            @Valid @RequestBody WorkforceDtos.UpdateTaskStatusRequest req
    ) {
        return ResponseEntity.ok(workforceService.updateTaskStatus(requireActor(principal), id, req, false));
    }

    @PostMapping("/tasks/{id}/submit")
    public ResponseEntity<WorkforceDtos.SubmissionView> submitTask(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id,
            @Valid @RequestBody WorkforceDtos.SubmitTaskRequest req
    ) {
        return ResponseEntity.ok(workforceService.submitTask(requireActor(principal), id, req));
    }

    @GetMapping("/tasks/{id}/submissions")
    public ResponseEntity<List<WorkforceDtos.SubmissionView>> listTaskSubmissions(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id
    ) {
        return ResponseEntity.ok(workforceService.listSubmissionsForTask(requireActor(principal), id, false));
    }

    // --- Notes ---
    @GetMapping("/notes")
    public ResponseEntity<List<EmployeeNote>> listMyNotes(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(workforceService.listNotesForEmployee(principal.getId()));
    }

    @PostMapping("/notes")
    public ResponseEntity<EmployeeNote> createNote(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody WorkforceDtos.CreateNoteRequest req
    ) {
        return ResponseEntity.ok(workforceService.createNote(requireActor(principal), req, false));
    }

    // --- Daily Updates ---
    @GetMapping("/daily-updates")
    public ResponseEntity<List<DailyWorkUpdate>> listMyDailyUpdates(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(workforceService.listDailyUpdatesForEmployee(principal.getId()));
    }

    @PostMapping("/daily-updates")
    public ResponseEntity<DailyWorkUpdate> submitDailyUpdate(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody WorkforceDtos.CreateDailyUpdateRequest req
    ) {
        return ResponseEntity.ok(workforceService.submitDailyUpdate(requireActor(principal), req));
    }

    // --- Offer Letters ---
    @GetMapping("/offers")
    public ResponseEntity<List<OfferLetter>> listMyOffers(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(offerLetterService.listForEmployee(principal.getId()));
    }

    @PostMapping("/offers/{id}/respond")
    public ResponseEntity<OfferLetter> respondToOffer(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id,
            @Valid @RequestBody WorkforceDtos.RespondOfferRequest req
    ) {
        return ResponseEntity.ok(offerLetterService.respondToOffer(requireActor(principal), id, req));
    }

    @GetMapping(value = "/offers/{id}/pdf", produces = MediaType.APPLICATION_PDF_VALUE)
    public ResponseEntity<byte[]> downloadMyOfferPdf(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable Long id
    ) {
        byte[] pdf = offerLetterService.renderOfferPdf(requireActor(principal), id, false);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=offer-letter-" + id + ".pdf")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdf);
    }
}
