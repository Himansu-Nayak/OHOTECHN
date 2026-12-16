package com.ohotech.backend.dto;

import com.ohotech.backend.entity.AttendanceCorrectionRequest;
import com.ohotech.backend.entity.AttendanceSession;
import com.ohotech.backend.entity.EmployeeNote;
import com.ohotech.backend.entity.EmployeeProfile;
import com.ohotech.backend.entity.OfferLetter;
import com.ohotech.backend.entity.WorkTask;
import com.ohotech.backend.entity.WorkTaskSubmission;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.Instant;
import java.time.LocalDate;

public final class WorkforceDtos {

    private WorkforceDtos() {}

    public record TeamRequest(
            @NotBlank String name,
            String slug,
            String description,
            Long managerUserId,
            Boolean active
    ) {}

    public record CreateEmployeeRequest(
            @NotBlank String name,
            @NotBlank @Email String email,
            String officialEmail,
            String phone,
            String employeeCode,
            Long teamId,
            String designation,
            Long reportingManagerId,
            LocalDate joiningDate,
            String role,
            Boolean sendInvitation
    ) {}

    public record UpdateEmployeeRequest(
            String name,
            String phone,
            Long teamId,
            String designation,
            Long reportingManagerId,
            LocalDate joiningDate,
            EmployeeProfile.AccountStatus status
    ) {}

    public record AcceptInviteRequest(
            @NotBlank String token,
            @NotBlank String password,
            String phone
    ) {}

    public record LocationSnapshotRequest(
            @NotNull AttendanceSession.LocationCaptureStatus status,
            Double latitude,
            Double longitude,
            Double accuracyMeters,
            String sessionId
    ) {}

    public record CorrectionRequestPayload(
            @NotNull Long attendanceSessionId,
            @NotNull Instant requestedLogoutAt,
            @NotBlank String reason
    ) {}

    public record ReviewDecisionRequest(
            @NotNull Boolean approved,
            String comment
    ) {}

    public record CreateTaskRequest(
            @NotBlank String title,
            String description,
            Long teamId,
            Long assignedToUserId,
            WorkTask.TaskPriority priority,
            Instant dueAt,
            String checklistJson
    ) {}

    public record UpdateTaskStatusRequest(
            @NotNull WorkTask.TaskStatus status,
            String checklistJson
    ) {}

    public record SubmitTaskRequest(
            @NotBlank String summary,
            String deliverableUrl,
            String evidenceNotes
    ) {}

    public record CreateNoteRequest(
            @NotNull EmployeeNote.NoteScope scope,
            Long employeeUserId,
            Long taskId,
            String title,
            @NotBlank String content
    ) {}

    public record CreateDailyUpdateRequest(
            LocalDate reportDate,
            @NotBlank String accomplishments,
            String blockers,
            String nextPlan,
            Double hoursWorked
    ) {}

    public record ReviewDailyUpdateRequest(
            @NotBlank String comment
    ) {}

    public record CreateOfferLetterRequest(
            @NotNull Long employeeProfileId,
            @NotBlank String roleTitle,
            @NotBlank String teamName,
            @NotBlank String employmentType,
            @NotNull LocalDate joiningDate,
            @NotBlank String compensationSummary,
            @NotBlank String workLocation,
            String probationTerms,
            String additionalTerms,
            @NotBlank String signatoryName,
            @NotBlank String signatoryTitle,
            Instant expiresAt
    ) {}

    public record RespondOfferRequest(
            @NotNull Boolean accepted,
            String responseNote
    ) {}

    public record EmployeeView(
            Long id,
            Long userId,
            String name,
            String email,
            String officialEmail,
            String phone,
            String role,
            String employeeCode,
            Long teamId,
            String teamName,
            String designation,
            Long reportingManagerId,
            LocalDate joiningDate,
            EmployeeProfile.AccountStatus status,
            String invitationDeliveryStatus,
            Instant invitationExpiresAt,
            Instant createdAt
    ) {}

    public record AttendanceView(
            Long id,
            Long userId,
            String employeeName,
            String employeeEmail,
            String sessionId,
            Instant loginAt,
            Instant logoutAt,
            Long durationSeconds,
            AttendanceSession.SessionStatus status,
            AttendanceSession.LogoutReason logoutReason,
            AttendanceSession.LocationCaptureStatus loginLocationStatus,
            Double loginLatitude,
            Double loginLongitude,
            Double loginAccuracyMeters,
            Instant loginLocationCapturedAt,
            AttendanceSession.LocationCaptureStatus logoutLocationStatus,
            Double logoutLatitude,
            Double logoutLongitude,
            Double logoutAccuracyMeters,
            Instant logoutLocationCapturedAt
    ) {}

    public record TaskView(
            Long id,
            String title,
            String description,
            Long teamId,
            String teamName,
            Long assignedToUserId,
            String assignedToName,
            Long assignedByUserId,
            WorkTask.TaskPriority priority,
            WorkTask.TaskStatus status,
            Instant dueAt,
            boolean overdue,
            Instant acknowledgedAt,
            Instant startedAt,
            Instant submittedAt,
            Instant approvedAt,
            Instant completedAt,
            String checklistJson,
            Instant createdAt,
            Instant updatedAt
    ) {}

    public record SubmissionView(
            Long id,
            Long taskId,
            String taskTitle,
            Long submittedByUserId,
            String submittedByName,
            String summary,
            String deliverableUrl,
            String evidenceNotes,
            WorkTaskSubmission.SubmissionStatus status,
            Long reviewedByUserId,
            String reviewComment,
            Instant reviewedAt,
            Instant createdAt
    ) {}

    public record CorrectionView(
            Long id,
            Long attendanceSessionId,
            Long employeeUserId,
            String employeeName,
            Instant requestedLogoutAt,
            String reason,
            AttendanceCorrectionRequest.CorrectionStatus status,
            Long reviewedByUserId,
            String reviewComment,
            Instant reviewedAt,
            Instant createdAt
    ) {}

    public record OfferLetterView(
            OfferLetter offer,
            boolean readyToApprove
    ) {}
}
