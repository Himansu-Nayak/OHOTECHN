package com.ohotech.backend.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "employee_notes", indexes = {
    @Index(name = "idx_employee_notes_author", columnList = "author_user_id"),
    @Index(name = "idx_employee_notes_employee", columnList = "employee_user_id"),
    @Index(name = "idx_employee_notes_task", columnList = "task_id"),
    @Index(name = "idx_employee_notes_scope", columnList = "scope")
})
public class EmployeeNote {

    public enum NoteScope {
        PRIVATE_EMPLOYEE,
        TASK_SHARED,
        ADMIN_INTERNAL
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "author_user_id", nullable = false)
    private Long authorUserId;

    @Column(name = "employee_user_id")
    private Long employeeUserId;

    @Column(name = "task_id")
    private Long taskId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private NoteScope scope = NoteScope.PRIVATE_EMPLOYEE;

    @Column(length = 200)
    private String title;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String content;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    @PrePersist
    protected void onCreate() {
        Instant now = Instant.now();
        this.createdAt = now;
        this.updatedAt = now;
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = Instant.now();
    }

    public Long getId() { return id; }
    public Long getAuthorUserId() { return authorUserId; }
    public void setAuthorUserId(Long authorUserId) { this.authorUserId = authorUserId; }
    public Long getEmployeeUserId() { return employeeUserId; }
    public void setEmployeeUserId(Long employeeUserId) { this.employeeUserId = employeeUserId; }
    public Long getTaskId() { return taskId; }
    public void setTaskId(Long taskId) { this.taskId = taskId; }
    public NoteScope getScope() { return scope; }
    public void setScope(NoteScope scope) { this.scope = scope; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
}
