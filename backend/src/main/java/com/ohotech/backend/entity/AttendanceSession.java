package com.ohotech.backend.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;

@Entity
@Table(name = "attendance_sessions", indexes = {
    @Index(name = "idx_att_user_login", columnList = "userId, loginAt"),
    @Index(name = "idx_att_status", columnList = "status")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AttendanceSession {
    public enum SessionStatus {
        ACTIVE,
        CLOSED,
        EXPIRED,
        REVOKED,
        INTERRUPTED
    }

    public enum LogoutReason {
        EXPLICIT_LOGOUT,
        SESSION_EXPIRED,
        ADMIN_REVOKED,
        INTERRUPTED,
        CORRECTION_APPROVED
    }

    public enum LocationCaptureStatus {
        NOT_REQUESTED,
        GRANTED,
        DENIED,
        UNAVAILABLE
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long employeeProfileId;

    @Column(nullable = false)
    private Long userId;

    @Column(nullable = false, unique = true, length = 64)
    private String sessionId;

    @Column(nullable = false)
    private Instant loginAt;

    private Instant logoutAt;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 24)
    @Builder.Default
    private SessionStatus status = SessionStatus.ACTIVE;

    @Enumerated(EnumType.STRING)
    @Column(length = 32)
    private LogoutReason logoutReason;

    @Column(length = 255)
    private String userAgent;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 24)
    @Builder.Default
    private LocationCaptureStatus loginLocationStatus = LocationCaptureStatus.NOT_REQUESTED;

    private Double loginLatitude;
    private Double loginLongitude;
    private Double loginAccuracyMeters;
    private Instant loginLocationCapturedAt;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 24)
    @Builder.Default
    private LocationCaptureStatus logoutLocationStatus = LocationCaptureStatus.NOT_REQUESTED;

    private Double logoutLatitude;
    private Double logoutLongitude;
    private Double logoutAccuracyMeters;
    private Instant logoutLocationCapturedAt;

    @Column(nullable = false, updatable = false)
    private Instant createdAt;

    @Column(nullable = false)
    private Instant updatedAt;

    @PrePersist
    protected void onCreate() {
        Instant now = Instant.now();
        createdAt = now;
        updatedAt = now;
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = Instant.now();
    }
}
