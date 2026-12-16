package com.ohotech.backend.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;
import java.time.LocalDate;

@Entity
@Table(name = "employee_profiles", indexes = {
    @Index(name = "idx_emp_team", columnList = "teamId"),
    @Index(name = "idx_emp_status", columnList = "status")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class EmployeeProfile {
    public enum AccountStatus {
        DRAFT,
        INVITATION_PENDING,
        ACTIVE,
        SUSPENDED,
        DEACTIVATED
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private Long userId;

    @Column(unique = true, length = 64)
    private String employeeCode;

    private Long teamId;

    @Column(length = 120)
    private String designation;

    private Long reportingManagerId;

    private LocalDate joiningDate;

    @Column(length = 500)
    private String profilePhotoUrl;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 32)
    @Builder.Default
    private AccountStatus status = AccountStatus.DRAFT;

    @Column(length = 128)
    private String invitationTokenHash;

    private Instant invitationExpiresAt;

    @Column(length = 120)
    private String invitationDeliveryStatus;

    private Long createdByUserId;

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
