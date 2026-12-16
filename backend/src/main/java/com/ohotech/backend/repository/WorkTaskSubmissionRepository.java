package com.ohotech.backend.repository;

import com.ohotech.backend.entity.WorkTaskSubmission;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface WorkTaskSubmissionRepository extends JpaRepository<WorkTaskSubmission, Long> {
    List<WorkTaskSubmission> findByTaskIdOrderByCreatedAtDesc(Long taskId);
    List<WorkTaskSubmission> findByStatusOrderByCreatedAtDesc(WorkTaskSubmission.SubmissionStatus status);
    List<WorkTaskSubmission> findAllByOrderByCreatedAtDesc();
}
