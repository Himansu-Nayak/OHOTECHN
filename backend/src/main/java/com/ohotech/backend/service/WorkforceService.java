package com.ohotech.backend.service;

import com.ohotech.backend.dto.WorkforceDtos;
import com.ohotech.backend.entity.*;
import com.ohotech.backend.exception.BadRequestException;
import com.ohotech.backend.exception.ResourceNotFoundException;
import com.ohotech.backend.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.time.Instant;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.*;

@Service
@RequiredArgsConstructor
public class WorkforceService {

    private static final SecureRandom SECURE_RANDOM = new SecureRandom();

    private final WorkforceTeamRepository teamRepository;
    private final EmployeeProfileRepository profileRepository;
    private final AttendanceSessionRepository attendanceRepository;
    private final AttendanceCorrectionRequestRepository correctionRepository;
    private final WorkTaskRepository taskRepository;
    private final WorkTaskSubmissionRepository submissionRepository;
    private final EmployeeNoteRepository noteRepository;
    private final DailyWorkUpdateRepository dailyUpdateRepository;
    private final UserRepository userRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuditService auditService;
    private final NotificationService notificationService;
    private final EmailService emailService;
    private final InvitationUrlService invitationUrlService;


    // -------------------------------------------------------------------------
    // 1. TEAMS
    // -------------------------------------------------------------------------

    @Transactional
    public WorkforceTeam createTeam(User actor, WorkforceDtos.TeamRequest req) {
        String name = req.name().trim();
        String slug = (req.slug() != null && !req.slug().isBlank())
                ? slugify(req.slug())
                : slugify(name);

        if (teamRepository.findBySlug(slug).isPresent() || teamRepository.findByNameIgnoreCase(name).isPresent()) {
            throw new BadRequestException("A team with this name or slug already exists.");
        }

        WorkforceTeam team = new WorkforceTeam();
        team.setName(name);
        team.setSlug(slug);
        team.setDescription(req.description());
        team.setManagerUserId(req.managerUserId());
        team.setActive(req.active() == null || req.active());
        WorkforceTeam saved = teamRepository.save(team);

        auditService.logUserEvent(actor, "WORKFORCE_TEAM_CREATED", "WorkforceTeam", String.valueOf(saved.getId()),
                "Created workforce team: " + saved.getName());
        return saved;
    }

    @Transactional
    public WorkforceTeam updateTeam(User actor, Long teamId, WorkforceDtos.TeamRequest req) {
        WorkforceTeam team = teamRepository.findById(teamId)
                .orElseThrow(() -> new ResourceNotFoundException("WorkforceTeam", "id", teamId));
        team.setName(req.name().trim());
        if (req.slug() != null && !req.slug().isBlank()) {
            team.setSlug(slugify(req.slug()));
        }
        team.setDescription(req.description());
        team.setManagerUserId(req.managerUserId());
        if (req.active() != null) {
            team.setActive(req.active());
        }
        WorkforceTeam saved = teamRepository.save(team);
        auditService.logUserEvent(actor, "WORKFORCE_TEAM_UPDATED", "WorkforceTeam", String.valueOf(saved.getId()),
                "Updated workforce team: " + saved.getName());
        return saved;
    }

    @Transactional(readOnly = true)
    public List<WorkforceTeam> listTeams() {
        return teamRepository.findAllByOrderByCreatedAtDesc();
    }

    // -------------------------------------------------------------------------
    // 2. EMPLOYEES & INVITATIONS
    // -------------------------------------------------------------------------

    @Transactional
    public Map<String, Object> createEmployee(User actor, WorkforceDtos.CreateEmployeeRequest req) {
        String email = req.email().trim().toLowerCase();
        if (userRepository.existsByEmail(email)) {
            throw new BadRequestException("An account with email " + email + " already exists.");
        }
        if (req.phone() != null && !req.phone().isBlank() && userRepository.existsByPhone(req.phone().trim())) {
            throw new BadRequestException("An account with this phone number already exists.");
        }

        Role targetRole = Role.ROLE_EMPLOYEE;
        if (req.role() != null && req.role().equalsIgnoreCase("ROLE_MANAGER")) {
            targetRole = Role.ROLE_MANAGER;
        }

        String empCode = (req.employeeCode() != null && !req.employeeCode().isBlank())
                ? req.employeeCode().trim().toUpperCase()
                : "OHO-EMP-" + UUID.randomUUID().toString().substring(0, 6).toUpperCase();

        if (profileRepository.findByEmployeeCode(empCode).isPresent()) {
            throw new BadRequestException("Employee code " + empCode + " is already in use.");
        }

        User user = User.builder()
                .name(req.name().trim())
                .email(email)
                .officialEmail(req.officialEmail() != null && !req.officialEmail().isBlank() ? req.officialEmail().trim().toLowerCase() : email)
                .phone(req.phone() != null && !req.phone().isBlank() ? req.phone().trim() : null)
                .passwordHash(passwordEncoder.encode(UUID.randomUUID().toString()))
                .role(targetRole)
                .enabled(false)
                .emailVerified(false)
                .phoneVerified(false)
                .failedLoginAttempts(0)
                .build();
        User savedUser = userRepository.save(user);

        EmployeeProfile profile = new EmployeeProfile();
        profile.setUserId(savedUser.getId());
        profile.setEmployeeCode(empCode);
        profile.setTeamId(req.teamId());
        profile.setDesignation(req.designation());
        profile.setReportingManagerId(req.reportingManagerId());
        profile.setJoiningDate(req.joiningDate());
        profile.setCreatedByUserId(actor.getId());

        String rawInviteToken = null;
        if (Boolean.TRUE.equals(req.sendInvitation())) {
            rawInviteToken = generateSecureToken();
            profile.setInvitationTokenHash(sha256(rawInviteToken));
            profile.setInvitationExpiresAt(Instant.now().plus(72, ChronoUnit.HOURS));
            profile.setStatus(EmployeeProfile.AccountStatus.INVITATION_PENDING);

            String inviteLink = invitationUrlService.buildActivationUrl(rawInviteToken);
            String teamName = req.teamId() != null
                    ? teamRepository.findById(req.teamId()).map(WorkforceTeam::getName).orElse(null)
                    : null;
            boolean smtpReady = emailService.isSmtpConfigured();
            try {
                emailService.sendHtmlEmail(
                        email,
                        "Welcome to OHO TECH — Activate Your Employee Workspace",
                        invitationUrlService.buildInvitationEmailHtml(
                                savedUser.getName(),
                                email,
                                empCode,
                                req.designation(),
                                teamName,
                                inviteLink
                        )
                );
                profile.setInvitationDeliveryStatus(smtpReady ? "SENT_VIA_SMTP" : "LOGGED_DEV_MODE_NO_SMTP");
            } catch (Exception e) {
                profile.setInvitationDeliveryStatus("FAILED_TO_DISPATCH");
            }
        } else {
            profile.setStatus(EmployeeProfile.AccountStatus.DRAFT);
            profile.setInvitationDeliveryStatus("NOT_SENT");
        }

        EmployeeProfile savedProfile = profileRepository.save(profile);
        auditService.logUserEvent(actor, "EMPLOYEE_CREATED", "EmployeeProfile", String.valueOf(savedProfile.getId()),
                "Created employee " + savedUser.getEmail() + " (" + empCode + ") with status " + savedProfile.getStatus());

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("employee", toEmployeeView(savedProfile, savedUser));
        if (rawInviteToken != null) {
            result.put("invitationToken", rawInviteToken);
            result.put("invitationLink", "/workforce/accept-invite?token=" + rawInviteToken);
        }
        return result;
    }

    @Transactional
    public WorkforceDtos.EmployeeView updateEmployee(User actor, Long profileId, WorkforceDtos.UpdateEmployeeRequest req) {
        EmployeeProfile profile = profileRepository.findById(profileId)
                .orElseThrow(() -> new ResourceNotFoundException("EmployeeProfile", "id", profileId));
        User user = userRepository.findById(profile.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", profile.getUserId()));

        if (req.name() != null && !req.name().isBlank()) {
            user.setName(req.name().trim());
        }
        if (req.phone() != null) {
            user.setPhone(req.phone().isBlank() ? null : req.phone().trim());
        }
        if (req.teamId() != null) {
            profile.setTeamId(req.teamId());
        }
        if (req.designation() != null) {
            profile.setDesignation(req.designation().trim());
        }
        if (req.reportingManagerId() != null) {
            profile.setReportingManagerId(req.reportingManagerId());
        }
        if (req.joiningDate() != null) {
            profile.setJoiningDate(req.joiningDate());
        }
        if (req.status() != null) {
            profile.setStatus(req.status());
            boolean active = req.status() == EmployeeProfile.AccountStatus.ACTIVE;
            user.setEnabled(active);
            if (!active) {
                revokeActiveAttendanceSessions(user.getId(), AttendanceSession.LogoutReason.ADMIN_REVOKED);
                refreshTokenRepository.deleteByUser(user);
            }
        }

        userRepository.save(user);
        EmployeeProfile saved = profileRepository.save(profile);
        auditService.logUserEvent(actor, "EMPLOYEE_UPDATED", "EmployeeProfile", String.valueOf(saved.getId()),
                "Updated employee " + user.getEmail() + " (status=" + saved.getStatus() + ")");
        return toEmployeeView(saved, user);
    }

    @Transactional
    public void revokeEmployeeSessions(User actor, Long profileId) {
        EmployeeProfile profile = profileRepository.findById(profileId)
                .orElseThrow(() -> new ResourceNotFoundException("EmployeeProfile", "id", profileId));
        User user = userRepository.findById(profile.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", profile.getUserId()));
        revokeActiveAttendanceSessions(profile.getUserId(), AttendanceSession.LogoutReason.ADMIN_REVOKED);
        refreshTokenRepository.deleteByUser(user);
        auditService.logUserEvent(actor, "EMPLOYEE_SESSIONS_REVOKED", "EmployeeProfile", String.valueOf(profile.getId()),
                "Revoked all active sessions for employee userId=" + profile.getUserId());
    }

    @Transactional
    public WorkforceDtos.EmployeeView acceptInvitation(WorkforceDtos.AcceptInviteRequest req) {
        if (req.password().length() < 8) {
            throw new BadRequestException("Password must be at least 8 characters.");
        }
        String hash = sha256(req.token().trim());
        EmployeeProfile profile = profileRepository.findByInvitationTokenHash(hash)
                .orElseThrow(() -> new BadRequestException("Invalid or already used invitation token."));

        if (profile.getInvitationExpiresAt() == null || Instant.now().isAfter(profile.getInvitationExpiresAt())) {
            throw new BadRequestException("Invitation token has expired. Contact your administrator for a new invite.");
        }

        User user = userRepository.findById(profile.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", profile.getUserId()));

        user.setPasswordHash(passwordEncoder.encode(req.password()));
        user.setEnabled(true);
        user.setEmailVerified(true);
        if (req.phone() != null && !req.phone().isBlank()) {
            user.setPhone(req.phone().trim());
        }
        userRepository.save(user);

        profile.setStatus(EmployeeProfile.AccountStatus.ACTIVE);
        profile.setInvitationTokenHash(null);
        profile.setInvitationExpiresAt(null);
        profile.setInvitationDeliveryStatus("ACCEPTED");
        EmployeeProfile saved = profileRepository.save(profile);

        auditService.logUserEvent(user, "EMPLOYEE_INVITATION_ACCEPTED", "EmployeeProfile", String.valueOf(saved.getId()),
                "Employee activated account via invitation: " + user.getEmail());
        return toEmployeeView(saved, user);
    }

    @Transactional(readOnly = true)
    public List<WorkforceDtos.EmployeeView> listEmployees(Long teamId) {
        List<EmployeeProfile> profiles = (teamId != null)
                ? profileRepository.findByTeamIdOrderByCreatedAtDesc(teamId)
                : profileRepository.findAllByOrderByCreatedAtDesc();
        return profiles.stream()
                .map(p -> {
                    User u = userRepository.findById(p.getUserId()).orElse(null);
                    return u != null ? toEmployeeView(p, u) : null;
                })
                .filter(Objects::nonNull)
                .toList();
    }

    @Transactional(readOnly = true)
    public WorkforceDtos.EmployeeView getEmployeeProfileByUserId(Long userId) {
        EmployeeProfile p = profileRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("EmployeeProfile", "userId", userId));
        User u = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
        return toEmployeeView(p, u);
    }

    // -------------------------------------------------------------------------
    // 3. ATTENDANCE, LOCATION SNAPSHOTS & CORRECTIONS
    // -------------------------------------------------------------------------

    @Transactional
    public AttendanceSession recordLoginSession(User user, String userAgent) {
        Optional<EmployeeProfile> profileOpt = profileRepository.findByUserId(user.getId());
        if (profileOpt.isEmpty()) {
            return null;
        }
        EmployeeProfile profile = profileOpt.get();
        if (profile.getStatus() != EmployeeProfile.AccountStatus.ACTIVE) {
            return null;
        }

        // Close any lingering active sessions as INTERRUPTED before opening new one
        List<AttendanceSession> active = attendanceRepository.findByUserIdAndStatus(user.getId(), AttendanceSession.SessionStatus.ACTIVE);
        for (AttendanceSession prev : active) {
            prev.setStatus(AttendanceSession.SessionStatus.INTERRUPTED);
            prev.setLogoutAt(Instant.now());
            prev.setLogoutReason(AttendanceSession.LogoutReason.INTERRUPTED);
            attendanceRepository.save(prev);
        }

        AttendanceSession session = new AttendanceSession();
        session.setEmployeeProfileId(profile.getId());
        session.setUserId(user.getId());
        session.setSessionId(UUID.randomUUID().toString());
        session.setLoginAt(Instant.now());
        session.setStatus(AttendanceSession.SessionStatus.ACTIVE);
        session.setUserAgent(userAgent);
        session.setLoginLocationStatus(AttendanceSession.LocationCaptureStatus.NOT_REQUESTED);
        session.setLogoutLocationStatus(AttendanceSession.LocationCaptureStatus.NOT_REQUESTED);
        return attendanceRepository.save(session);
    }

    @Transactional
    public AttendanceSession recordLoginLocation(User user, WorkforceDtos.LocationSnapshotRequest req) {
        validateLocationRequest(req);
        AttendanceSession session = resolveTargetSession(user.getId(), req.sessionId());
        session.setLoginLocationStatus(req.status());
        if (req.status() == AttendanceSession.LocationCaptureStatus.GRANTED) {
            session.setLoginLatitude(req.latitude());
            session.setLoginLongitude(req.longitude());
            session.setLoginAccuracyMeters(req.accuracyMeters());
            session.setLoginLocationCapturedAt(Instant.now());
        } else {
            session.setLoginLatitude(null);
            session.setLoginLongitude(null);
            session.setLoginAccuracyMeters(null);
            session.setLoginLocationCapturedAt(Instant.now());
        }
        AttendanceSession saved = attendanceRepository.save(session);
        auditService.logUserEvent(user, "ATTENDANCE_LOGIN_LOCATION", "AttendanceSession", String.valueOf(saved.getId()),
                "Recorded login location status=" + req.status());
        return saved;
    }

    @Transactional
    public AttendanceSession recordLogoutSession(User user, WorkforceDtos.LocationSnapshotRequest req) {
        AttendanceSession session = resolveTargetSession(user.getId(), req != null ? req.sessionId() : null);
        // Prevent duplicate logout overwrites on already-closed/revoked/expired sessions
        if (session.getStatus() != AttendanceSession.SessionStatus.ACTIVE) {
            return session;
        }
        session.setLogoutAt(Instant.now());
        session.setStatus(AttendanceSession.SessionStatus.CLOSED);
        session.setLogoutReason(AttendanceSession.LogoutReason.EXPLICIT_LOGOUT);
        if (req != null) {
            validateLocationRequest(req);
            session.setLogoutLocationStatus(req.status());
            if (req.status() == AttendanceSession.LocationCaptureStatus.GRANTED) {
                session.setLogoutLatitude(req.latitude());
                session.setLogoutLongitude(req.longitude());
                session.setLogoutAccuracyMeters(req.accuracyMeters());
            }
            session.setLogoutLocationCapturedAt(Instant.now());
        }
        AttendanceSession saved = attendanceRepository.save(session);
        refreshTokenRepository.deleteByUser(user);
        auditService.logUserEvent(user, "ATTENDANCE_LOGOUT", "AttendanceSession", String.valueOf(saved.getId()),
                "Employee logged out (session=" + saved.getSessionId() + ")");
        return saved;
    }

    @Transactional
    public int expireStaleSessions(Instant cutoff) {
        List<AttendanceSession> all = attendanceRepository.findAllByOrderByLoginAtDesc();
        int expiredCount = 0;
        for (AttendanceSession s : all) {
            if (s.getStatus() == AttendanceSession.SessionStatus.ACTIVE && s.getLoginAt().isBefore(cutoff)) {
                s.setStatus(AttendanceSession.SessionStatus.EXPIRED);
                s.setLogoutReason(AttendanceSession.LogoutReason.SESSION_EXPIRED);
                // Do not fabricate an explicit logout timestamp for expired sessions
                attendanceRepository.save(s);
                expiredCount++;
            }
        }
        return expiredCount;
    }

    @Transactional
    public AttendanceCorrectionRequest submitCorrectionRequest(User employee, WorkforceDtos.CorrectionRequestPayload req) {
        AttendanceSession session = attendanceRepository.findById(req.attendanceSessionId())
                .orElseThrow(() -> new ResourceNotFoundException("AttendanceSession", "id", req.attendanceSessionId()));
        if (!session.getUserId().equals(employee.getId())) {
            throw new AccessDeniedException("You can only request corrections for your own attendance sessions.");
        }
        AttendanceCorrectionRequest cr = new AttendanceCorrectionRequest();
        cr.setAttendanceSessionId(session.getId());
        cr.setEmployeeUserId(employee.getId());
        cr.setRequestedLogoutAt(req.requestedLogoutAt());
        cr.setReason(req.reason().trim());
        cr.setStatus(AttendanceCorrectionRequest.CorrectionStatus.PENDING);
        AttendanceCorrectionRequest saved = correctionRepository.save(cr);

        auditService.logUserEvent(employee, "ATTENDANCE_CORRECTION_REQUESTED", "AttendanceCorrectionRequest",
                String.valueOf(saved.getId()), "Requested logout correction for session " + session.getId());
        return saved;
    }

    @Transactional
    public AttendanceCorrectionRequest reviewCorrectionRequest(User admin, Long correctionId, WorkforceDtos.ReviewDecisionRequest req) {
        AttendanceCorrectionRequest cr = correctionRepository.findById(correctionId)
                .orElseThrow(() -> new ResourceNotFoundException("AttendanceCorrectionRequest", "id", correctionId));
        if (cr.getStatus() != AttendanceCorrectionRequest.CorrectionStatus.PENDING) {
            throw new BadRequestException("Correction request has already been reviewed.");
        }
        if (Boolean.FALSE.equals(req.approved()) && (req.comment() == null || req.comment().isBlank())) {
            throw new BadRequestException("A review comment is required when rejecting an attendance correction.");
        }
        cr.setStatus(Boolean.TRUE.equals(req.approved())
                ? AttendanceCorrectionRequest.CorrectionStatus.APPROVED
                : AttendanceCorrectionRequest.CorrectionStatus.REJECTED);
        cr.setReviewedByUserId(admin.getId());
        cr.setReviewComment(req.comment());
        cr.setReviewedAt(Instant.now());
        AttendanceCorrectionRequest saved = correctionRepository.save(cr);

        if (Boolean.TRUE.equals(req.approved())) {
            AttendanceSession session = attendanceRepository.findById(cr.getAttendanceSessionId())
                    .orElseThrow(() -> new ResourceNotFoundException("AttendanceSession", "id", cr.getAttendanceSessionId()));
            Instant previousLogout = session.getLogoutAt();
            session.setLogoutAt(cr.getRequestedLogoutAt());
            session.setStatus(AttendanceSession.SessionStatus.CLOSED);
            session.setLogoutReason(AttendanceSession.LogoutReason.CORRECTION_APPROVED);
            attendanceRepository.save(session);

            auditService.logUserEvent(admin, "ATTENDANCE_CORRECTION_APPROVED", "AttendanceSession",
                    String.valueOf(session.getId()),
                    "Approved correction #" + cr.getId() + ": logoutAt changed from " + previousLogout + " to " + cr.getRequestedLogoutAt());
        } else {
            auditService.logUserEvent(admin, "ATTENDANCE_CORRECTION_REJECTED", "AttendanceCorrectionRequest",
                    String.valueOf(cr.getId()), "Rejected correction: " + req.comment());
        }
        return saved;
    }

    @Transactional(readOnly = true)
    public List<WorkforceDtos.AttendanceView> listAttendanceForAdmin() {
        return attendanceRepository.findAllByOrderByLoginAtDesc().stream().map(this::toAttendanceView).toList();
    }

    @Transactional(readOnly = true)
    public List<WorkforceDtos.AttendanceView> listAttendanceForEmployee(Long userId) {
        return attendanceRepository.findByUserIdOrderByLoginAtDesc(userId).stream().map(this::toAttendanceView).toList();
    }

    @Transactional(readOnly = true)
    public List<WorkforceDtos.CorrectionView> listCorrectionsForAdmin() {
        return correctionRepository.findAllByOrderByCreatedAtDesc().stream().map(this::toCorrectionView).toList();
    }

    @Transactional(readOnly = true)
    public List<WorkforceDtos.CorrectionView> listCorrectionsForEmployee(Long userId) {
        return correctionRepository.findByEmployeeUserIdOrderByCreatedAtDesc(userId).stream().map(this::toCorrectionView).toList();
    }

    // -------------------------------------------------------------------------
    // 4. WORK TASKS & APPROVALS
    // -------------------------------------------------------------------------

    @Transactional
    public WorkforceDtos.TaskView createTask(User actor, WorkforceDtos.CreateTaskRequest req) {
        WorkTask task = new WorkTask();
        task.setTitle(req.title().trim());
        task.setDescription(req.description());
        task.setTeamId(req.teamId());
        task.setAssignedToUserId(req.assignedToUserId());
        task.setAssignedByUserId(actor.getId());
        task.setPriority(req.priority() != null ? req.priority() : WorkTask.TaskPriority.MEDIUM);
        task.setStatus(WorkTask.TaskStatus.ASSIGNED);
        task.setDueAt(req.dueAt());
        task.setChecklistJson(req.checklistJson());

        WorkTask saved = taskRepository.save(task);
        if (saved.getAssignedToUserId() != null) {
            try {
                notificationService.createNotification(
                        saved.getAssignedToUserId(),
                        "New Work Assigned: " + saved.getTitle(),
                        "You have been assigned a new task (" + saved.getPriority() + ").",
                        NotificationType.INFO,
                        NotificationCategory.SYSTEM,
                        "/employee"
                );
            } catch (Exception ignored) {}
        }
        auditService.logUserEvent(actor, "WORK_TASK_CREATED", "WorkTask", String.valueOf(saved.getId()),
                "Assigned task '" + saved.getTitle() + "' to userId=" + saved.getAssignedToUserId());
        return toTaskView(saved);
    }

    @Transactional
    public WorkforceDtos.TaskView updateTaskStatus(User actor, Long taskId, WorkforceDtos.UpdateTaskStatusRequest req, boolean isAdmin) {
        WorkTask task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ResourceNotFoundException("WorkTask", "id", taskId));
        if (!isAdmin && !Objects.equals(task.getAssignedToUserId(), actor.getId())) {
            throw new AccessDeniedException("You can only update tasks assigned to you.");
        }
        if (!isAdmin && (req.status() == WorkTask.TaskStatus.APPROVED
                || req.status() == WorkTask.TaskStatus.COMPLETED
                || req.status() == WorkTask.TaskStatus.SUBMITTED)) {
            throw new AccessDeniedException("Employees cannot self-approve, complete, or bypass work submission.");
        }
        if (task.getStatus() == WorkTask.TaskStatus.CANCELLED || task.getStatus() == WorkTask.TaskStatus.COMPLETED) {
            if (!isAdmin) {
                throw new BadRequestException("Cannot modify a " + task.getStatus() + " task.");
            }
        }

        Instant now = Instant.now();
        task.setStatus(req.status());
        if (req.checklistJson() != null) {
            task.setChecklistJson(req.checklistJson());
        }
        if (req.status() == WorkTask.TaskStatus.ACKNOWLEDGED && task.getAcknowledgedAt() == null) {
            task.setAcknowledgedAt(now);
        } else if (req.status() == WorkTask.TaskStatus.IN_PROGRESS && task.getStartedAt() == null) {
            task.setStartedAt(now);
        } else if (req.status() == WorkTask.TaskStatus.COMPLETED && task.getCompletedAt() == null) {
            task.setCompletedAt(now);
        }

        WorkTask saved = taskRepository.save(task);
        auditService.logUserEvent(actor, "WORK_TASK_STATUS_UPDATED", "WorkTask", String.valueOf(saved.getId()),
                "Task status updated to " + saved.getStatus());
        return toTaskView(saved);
    }

    @Transactional
    public WorkforceDtos.SubmissionView submitTask(User employee, Long taskId, WorkforceDtos.SubmitTaskRequest req) {
        WorkTask task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ResourceNotFoundException("WorkTask", "id", taskId));
        if (!Objects.equals(task.getAssignedToUserId(), employee.getId())) {
            throw new AccessDeniedException("You can only submit work for tasks assigned to you.");
        }
        boolean hasPending = submissionRepository.findByTaskIdOrderByCreatedAtDesc(task.getId()).stream()
                .anyMatch(s -> s.getStatus() == WorkTaskSubmission.SubmissionStatus.PENDING_REVIEW);
        if (hasPending) {
            throw new BadRequestException("A submission is already pending administrator review for this task.");
        }

        WorkTaskSubmission submission = new WorkTaskSubmission();
        submission.setTaskId(task.getId());
        submission.setSubmittedByUserId(employee.getId());
        submission.setSummary(req.summary().trim());
        submission.setDeliverableUrl(req.deliverableUrl());
        submission.setEvidenceNotes(req.evidenceNotes());
        submission.setStatus(WorkTaskSubmission.SubmissionStatus.PENDING_REVIEW);
        WorkTaskSubmission savedSub = submissionRepository.save(submission);

        task.setStatus(WorkTask.TaskStatus.SUBMITTED);
        task.setSubmittedAt(Instant.now());
        taskRepository.save(task);

        auditService.logUserEvent(employee, "WORK_TASK_SUBMITTED", "WorkTaskSubmission", String.valueOf(savedSub.getId()),
                "Submitted work for task #" + task.getId());
        return toSubmissionView(savedSub);
    }

    @Transactional
    public WorkforceDtos.SubmissionView reviewSubmission(User admin, Long submissionId, WorkforceDtos.ReviewDecisionRequest req) {
        WorkTaskSubmission sub = submissionRepository.findById(submissionId)
                .orElseThrow(() -> new ResourceNotFoundException("WorkTaskSubmission", "id", submissionId));
        if (sub.getSubmittedByUserId().equals(admin.getId())) {
            throw new AccessDeniedException("Self-approval of work submissions is prohibited.");
        }
        if (Boolean.FALSE.equals(req.approved()) && (req.comment() == null || req.comment().isBlank())) {
            throw new BadRequestException("A review comment is required when requesting changes.");
        }

        WorkTask task = taskRepository.findById(sub.getTaskId())
                .orElseThrow(() -> new ResourceNotFoundException("WorkTask", "id", sub.getTaskId()));

        Instant now = Instant.now();
        sub.setReviewedByUserId(admin.getId());
        sub.setReviewComment(req.comment());
        sub.setReviewedAt(now);

        if (Boolean.TRUE.equals(req.approved())) {
            sub.setStatus(WorkTaskSubmission.SubmissionStatus.APPROVED);
            task.setStatus(WorkTask.TaskStatus.APPROVED);
            task.setApprovedAt(now);
            task.setApprovedByUserId(admin.getId());
        } else {
            sub.setStatus(WorkTaskSubmission.SubmissionStatus.CHANGES_REQUESTED);
            task.setStatus(WorkTask.TaskStatus.CHANGES_REQUESTED);
        }

        WorkTaskSubmission savedSub = submissionRepository.save(sub);
        taskRepository.save(task);

        try {
            notificationService.createNotification(
                    sub.getSubmittedByUserId(),
                    Boolean.TRUE.equals(req.approved()) ? "Work Approved: " + task.getTitle() : "Changes Requested: " + task.getTitle(),
                    req.comment() != null && !req.comment().isBlank() ? req.comment() : "Your work submission has been reviewed.",
                    Boolean.TRUE.equals(req.approved()) ? NotificationType.SUCCESS : NotificationType.WARNING,
                    NotificationCategory.SYSTEM,
                    "/employee"
            );
        } catch (Exception ignored) {}

        auditService.logUserEvent(admin,
                Boolean.TRUE.equals(req.approved()) ? "WORK_SUBMISSION_APPROVED" : "WORK_SUBMISSION_CHANGES_REQUESTED",
                "WorkTaskSubmission", String.valueOf(savedSub.getId()),
                "Reviewed submission #" + savedSub.getId() + " for task #" + task.getId());
        return toSubmissionView(savedSub);
    }

    @Transactional(readOnly = true)
    public List<WorkforceDtos.TaskView> listTasksForAdmin() {
        return taskRepository.findAllByOrderByCreatedAtDesc().stream().map(this::toTaskView).toList();
    }

    @Transactional(readOnly = true)
    public List<WorkforceDtos.TaskView> listTasksForEmployee(Long userId) {
        return taskRepository.findByAssignedToUserIdOrderByCreatedAtDesc(userId).stream().map(this::toTaskView).toList();
    }

    @Transactional(readOnly = true)
    public List<WorkforceDtos.SubmissionView> listSubmissionsForAdmin() {
        return submissionRepository.findAllByOrderByCreatedAtDesc().stream().map(this::toSubmissionView).toList();
    }

    @Transactional(readOnly = true)
    public List<WorkforceDtos.SubmissionView> listSubmissionsForTask(User requester, Long taskId, boolean isAdmin) {
        WorkTask task = taskRepository.findById(taskId)
                .orElseThrow(() -> new ResourceNotFoundException("WorkTask", "id", taskId));
        if (!isAdmin && !Objects.equals(task.getAssignedToUserId(), requester.getId())) {
            throw new AccessDeniedException("Access denied to task submissions.");
        }
        return submissionRepository.findByTaskIdOrderByCreatedAtDesc(taskId).stream().map(this::toSubmissionView).toList();
    }

    // -------------------------------------------------------------------------
    // 5. THREE-SCOPE NOTES
    // -------------------------------------------------------------------------

    @Transactional
    public EmployeeNote createNote(User actor, WorkforceDtos.CreateNoteRequest req, boolean isAdmin) {
        if (req.scope() == EmployeeNote.NoteScope.ADMIN_INTERNAL && !isAdmin) {
            throw new AccessDeniedException("Only administrators or managers can create ADMIN_INTERNAL notes.");
        }
        if (req.scope() == EmployeeNote.NoteScope.TASK_SHARED && req.taskId() == null) {
            throw new BadRequestException("taskId is required for TASK_SHARED notes.");
        }
        if (req.scope() == EmployeeNote.NoteScope.TASK_SHARED && !isAdmin) {
            WorkTask task = taskRepository.findById(req.taskId())
                    .orElseThrow(() -> new ResourceNotFoundException("WorkTask", "id", req.taskId()));
            if (!Objects.equals(task.getAssignedToUserId(), actor.getId())) {
                throw new AccessDeniedException("You can only add task notes to tasks assigned to you.");
            }
        }

        EmployeeNote note = new EmployeeNote();
        note.setAuthorUserId(actor.getId());
        note.setEmployeeUserId(req.scope() == EmployeeNote.NoteScope.PRIVATE_EMPLOYEE ? actor.getId() : req.employeeUserId());
        note.setTaskId(req.taskId());
        note.setScope(req.scope());
        note.setTitle(req.title());
        note.setContent(req.content().trim());

        EmployeeNote saved = noteRepository.save(note);
        auditService.logUserEvent(actor, "WORKFORCE_NOTE_CREATED", "EmployeeNote", String.valueOf(saved.getId()),
                "Created " + saved.getScope() + " note");
        return saved;
    }

    @Transactional(readOnly = true)
    public List<EmployeeNote> listNotesForEmployee(Long employeeUserId) {
        List<EmployeeNote> result = new ArrayList<>();
        result.addAll(noteRepository.findByAuthorUserIdAndScopeOrderByUpdatedAtDesc(employeeUserId, EmployeeNote.NoteScope.PRIVATE_EMPLOYEE));

        List<WorkTask> myTasks = taskRepository.findByAssignedToUserIdOrderByCreatedAtDesc(employeeUserId);
        for (WorkTask t : myTasks) {
            result.addAll(noteRepository.findByTaskIdAndScopeOrderByCreatedAtDesc(t.getId(), EmployeeNote.NoteScope.TASK_SHARED));
        }
        result.sort(Comparator.comparing(EmployeeNote::getUpdatedAt).reversed());
        return result;
    }

    @Transactional(readOnly = true)
    public List<EmployeeNote> listNotesForAdmin(Long adminUserId) {
        // Admin sees ADMIN_INTERNAL, TASK_SHARED, and their OWN PRIVATE_EMPLOYEE notes — NEVER other employees' PRIVATE_EMPLOYEE notes
        List<EmployeeNote> result = new ArrayList<>();
        result.addAll(noteRepository.findByScopeOrderByUpdatedAtDesc(EmployeeNote.NoteScope.ADMIN_INTERNAL));
        result.addAll(noteRepository.findByScopeOrderByUpdatedAtDesc(EmployeeNote.NoteScope.TASK_SHARED));
        result.addAll(noteRepository.findByAuthorUserIdAndScopeOrderByUpdatedAtDesc(adminUserId, EmployeeNote.NoteScope.PRIVATE_EMPLOYEE));
        result.sort(Comparator.comparing(EmployeeNote::getUpdatedAt).reversed());
        return result;
    }

    // -------------------------------------------------------------------------
    // 6. DAILY WORK UPDATES
    // -------------------------------------------------------------------------

    @Transactional
    public DailyWorkUpdate submitDailyUpdate(User employee, WorkforceDtos.CreateDailyUpdateRequest req) {
        EmployeeProfile profile = profileRepository.findByUserId(employee.getId()).orElse(null);

        DailyWorkUpdate update = new DailyWorkUpdate();
        update.setEmployeeUserId(employee.getId());
        update.setTeamId(profile != null ? profile.getTeamId() : null);
        update.setReportDate(req.reportDate() != null ? req.reportDate() : LocalDate.now());
        update.setAccomplishments(req.accomplishments().trim());
        update.setBlockers(req.blockers());
        update.setNextPlan(req.nextPlan());
        update.setHoursWorked(req.hoursWorked());

        DailyWorkUpdate saved = dailyUpdateRepository.save(update);
        auditService.logUserEvent(employee, "DAILY_WORK_UPDATE_SUBMITTED", "DailyWorkUpdate", String.valueOf(saved.getId()),
                "Submitted daily work update for " + saved.getReportDate());
        return saved;
    }

    @Transactional
    public DailyWorkUpdate reviewDailyUpdate(User admin, Long updateId, WorkforceDtos.ReviewDailyUpdateRequest req) {
        DailyWorkUpdate update = dailyUpdateRepository.findById(updateId)
                .orElseThrow(() -> new ResourceNotFoundException("DailyWorkUpdate", "id", updateId));
        update.setAdminReviewComment(req.comment().trim());
        update.setReviewedByUserId(admin.getId());
        update.setReviewedAt(Instant.now());
        DailyWorkUpdate saved = dailyUpdateRepository.save(update);
        auditService.logUserEvent(admin, "DAILY_WORK_UPDATE_REVIEWED", "DailyWorkUpdate", String.valueOf(saved.getId()),
                "Reviewed daily work update #" + saved.getId());
        return saved;
    }

    @Transactional(readOnly = true)
    public List<DailyWorkUpdate> listDailyUpdatesForEmployee(Long employeeUserId) {
        return dailyUpdateRepository.findByEmployeeUserIdOrderByReportDateDescCreatedAtDesc(employeeUserId);
    }

    @Transactional(readOnly = true)
    public List<DailyWorkUpdate> listDailyUpdatesForAdmin() {
        return dailyUpdateRepository.findAllByOrderByReportDateDescCreatedAtDesc();
    }

    // -------------------------------------------------------------------------
    // 7. CSV EXPORTS (NO SECRETS)
    // -------------------------------------------------------------------------

    @Transactional(readOnly = true)
    public String exportAttendanceCsv() {
        StringBuilder sb = new StringBuilder();
        sb.append("SessionID,EmployeeName,EmployeeEmail,LoginAt,LogoutAt,Status,LogoutReason,LoginLocationStatus,LoginLat,LoginLng,LogoutLocationStatus,LogoutLat,LogoutLng\n");
        for (WorkforceDtos.AttendanceView a : listAttendanceForAdmin()) {
            sb.append(csv(a.sessionId())).append(',')
                    .append(csv(a.employeeName())).append(',')
                    .append(csv(a.employeeEmail())).append(',')
                    .append(csv(a.loginAt() != null ? a.loginAt().toString() : "")).append(',')
                    .append(csv(a.logoutAt() != null ? a.logoutAt().toString() : "")).append(',')
                    .append(csv(a.status() != null ? a.status().name() : "")).append(',')
                    .append(csv(a.logoutReason() != null ? a.logoutReason().name() : "")).append(',')
                    .append(csv(a.loginLocationStatus() != null ? a.loginLocationStatus().name() : "")).append(',')
                    .append(csv(a.loginLatitude() != null ? String.valueOf(a.loginLatitude()) : "")).append(',')
                    .append(csv(a.loginLongitude() != null ? String.valueOf(a.loginLongitude()) : "")).append(',')
                    .append(csv(a.logoutLocationStatus() != null ? a.logoutLocationStatus().name() : "")).append(',')
                    .append(csv(a.logoutLatitude() != null ? String.valueOf(a.logoutLatitude()) : "")).append(',')
                    .append(csv(a.logoutLongitude() != null ? String.valueOf(a.logoutLongitude()) : ""))
                    .append('\n');
        }
        return sb.toString();
    }

    // -------------------------------------------------------------------------
    // HELPERS
    // -------------------------------------------------------------------------

    private void revokeActiveAttendanceSessions(Long userId, AttendanceSession.LogoutReason reason) {
        List<AttendanceSession> active = attendanceRepository.findByUserIdAndStatus(userId, AttendanceSession.SessionStatus.ACTIVE);
        for (AttendanceSession s : active) {
            s.setStatus(reason == AttendanceSession.LogoutReason.ADMIN_REVOKED
                    ? AttendanceSession.SessionStatus.REVOKED
                    : AttendanceSession.SessionStatus.CLOSED);
            s.setLogoutAt(Instant.now());
            s.setLogoutReason(reason);
            attendanceRepository.save(s);
        }
    }

    private AttendanceSession resolveTargetSession(Long userId, String sessionId) {
        if (sessionId != null && !sessionId.isBlank()) {
            AttendanceSession s = attendanceRepository.findBySessionId(sessionId)
                    .orElseThrow(() -> new ResourceNotFoundException("AttendanceSession", "sessionId", sessionId));
            if (!s.getUserId().equals(userId)) {
                throw new AccessDeniedException("Session does not belong to current user.");
            }
            return s;
        }
        List<AttendanceSession> active = attendanceRepository.findByUserIdAndStatus(userId, AttendanceSession.SessionStatus.ACTIVE);
        if (!active.isEmpty()) {
            return active.get(0);
        }
        List<AttendanceSession> all = attendanceRepository.findByUserIdOrderByLoginAtDesc(userId);
        if (all.isEmpty()) {
            throw new BadRequestException("No attendance session found for employee.");
        }
        return all.get(0);
    }

    private void validateLocationRequest(WorkforceDtos.LocationSnapshotRequest req) {
        if (req.status() == AttendanceSession.LocationCaptureStatus.GRANTED) {
            if (req.latitude() == null || req.longitude() == null) {
                throw new BadRequestException("Latitude and longitude are required when location permission is GRANTED.");
            }
            if (Double.isNaN(req.latitude()) || Double.isInfinite(req.latitude())
                    || Double.isNaN(req.longitude()) || Double.isInfinite(req.longitude())) {
                throw new BadRequestException("Coordinates must be finite numbers.");
            }
            if (req.latitude() < -90.0 || req.latitude() > 90.0 || req.longitude() < -180.0 || req.longitude() > 180.0) {
                throw new BadRequestException("Coordinates out of valid geographic bounds.");
            }
            if (req.accuracyMeters() != null && (Double.isNaN(req.accuracyMeters()) || req.accuracyMeters() < 0.0)) {
                throw new BadRequestException("Location accuracy cannot be negative.");
            }
        }
    }

    private WorkforceDtos.EmployeeView toEmployeeView(EmployeeProfile p, User u) {
        String teamName = null;
        if (p.getTeamId() != null) {
            teamName = teamRepository.findById(p.getTeamId()).map(WorkforceTeam::getName).orElse(null);
        }
        return new WorkforceDtos.EmployeeView(
                p.getId(), u.getId(), u.getName(), u.getEmail(), u.getOfficialEmail(), u.getPhone(),
                u.getRole().name(), p.getEmployeeCode(), p.getTeamId(), teamName, p.getDesignation(),
                p.getReportingManagerId(), p.getJoiningDate(), p.getStatus(),
                p.getInvitationDeliveryStatus(), p.getInvitationExpiresAt(), p.getCreatedAt()
        );
    }

    private WorkforceDtos.AttendanceView toAttendanceView(AttendanceSession s) {
        User u = userRepository.findById(s.getUserId()).orElse(null);
        Long durationSeconds = (s.getLoginAt() != null && s.getLogoutAt() != null)
                ? Math.max(0L, ChronoUnit.SECONDS.between(s.getLoginAt(), s.getLogoutAt()))
                : null;
        return new WorkforceDtos.AttendanceView(
                s.getId(), s.getUserId(),
                u != null ? u.getName() : "Unknown",
                u != null ? u.getEmail() : "",
                s.getSessionId(), s.getLoginAt(), s.getLogoutAt(), durationSeconds, s.getStatus(), s.getLogoutReason(),
                s.getLoginLocationStatus(), s.getLoginLatitude(), s.getLoginLongitude(), s.getLoginAccuracyMeters(), s.getLoginLocationCapturedAt(),
                s.getLogoutLocationStatus(), s.getLogoutLatitude(), s.getLogoutLongitude(), s.getLogoutAccuracyMeters(), s.getLogoutLocationCapturedAt()
        );
    }

    private WorkforceDtos.TaskView toTaskView(WorkTask t) {
        String teamName = t.getTeamId() != null ? teamRepository.findById(t.getTeamId()).map(WorkforceTeam::getName).orElse(null) : null;
        String assigneeName = t.getAssignedToUserId() != null ? userRepository.findById(t.getAssignedToUserId()).map(User::getName).orElse(null) : null;
        boolean overdue = t.getDueAt() != null
                && Instant.now().isAfter(t.getDueAt())
                && t.getStatus() != WorkTask.TaskStatus.COMPLETED
                && t.getStatus() != WorkTask.TaskStatus.APPROVED
                && t.getStatus() != WorkTask.TaskStatus.CANCELLED;
        return new WorkforceDtos.TaskView(
                t.getId(), t.getTitle(), t.getDescription(), t.getTeamId(), teamName,
                t.getAssignedToUserId(), assigneeName, t.getAssignedByUserId(),
                t.getPriority(), t.getStatus(), t.getDueAt(), overdue,
                t.getAcknowledgedAt(), t.getStartedAt(), t.getSubmittedAt(), t.getApprovedAt(), t.getCompletedAt(),
                t.getChecklistJson(), t.getCreatedAt(), t.getUpdatedAt()
        );
    }

    private WorkforceDtos.SubmissionView toSubmissionView(WorkTaskSubmission s) {
        String taskTitle = taskRepository.findById(s.getTaskId()).map(WorkTask::getTitle).orElse("Task #" + s.getTaskId());
        String submitterName = userRepository.findById(s.getSubmittedByUserId()).map(User::getName).orElse("Employee");
        return new WorkforceDtos.SubmissionView(
                s.getId(), s.getTaskId(), taskTitle, s.getSubmittedByUserId(), submitterName,
                s.getSummary(), s.getDeliverableUrl(), s.getEvidenceNotes(),
                s.getStatus(), s.getReviewedByUserId(), s.getReviewComment(), s.getReviewedAt(), s.getCreatedAt()
        );
    }

    private WorkforceDtos.CorrectionView toCorrectionView(AttendanceCorrectionRequest cr) {
        String name = userRepository.findById(cr.getEmployeeUserId()).map(User::getName).orElse("Employee");
        return new WorkforceDtos.CorrectionView(
                cr.getId(), cr.getAttendanceSessionId(), cr.getEmployeeUserId(), name,
                cr.getRequestedLogoutAt(), cr.getReason(), cr.getStatus(),
                cr.getReviewedByUserId(), cr.getReviewComment(), cr.getReviewedAt(), cr.getCreatedAt()
        );
    }

    private String slugify(String input) {
        return input.trim().toLowerCase().replaceAll("[^a-z0-9]+", "-").replaceAll("^-|-$", "");
    }

    private String generateSecureToken() {
        byte[] bytes = new byte[32];
        SECURE_RANDOM.nextBytes(bytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }

    private String sha256(String raw) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] digest = md.digest(raw.getBytes(StandardCharsets.UTF_8));
            StringBuilder hex = new StringBuilder();
            for (byte b : digest) {
                hex.append(String.format("%02x", b));
            }
            return hex.toString();
        } catch (Exception e) {
            throw new IllegalStateException("SHA-256 unavailable", e);
        }
    }

    private String csv(String v) {
        if (v == null) return "\"\"";
        String safe = v;
        if (!safe.isEmpty() && (safe.startsWith("=") || safe.startsWith("+") || safe.startsWith("-") || safe.startsWith("@"))) {
            safe = "'" + safe;
        }
        return "\"" + safe.replace("\"", "\"\"") + "\"";
    }

    private String escapeHtml(String v) {
        if (v == null) return "";
        return v.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;");
    }
}
