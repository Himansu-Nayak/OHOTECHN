package com.ohotech.backend.repository;

import com.ohotech.backend.entity.WorkTask;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface WorkTaskRepository extends JpaRepository<WorkTask, Long> {
    List<WorkTask> findByAssignedToUserIdOrderByCreatedAtDesc(Long assignedToUserId);
    List<WorkTask> findByTeamIdOrderByCreatedAtDesc(Long teamId);
    List<WorkTask> findAllByOrderByCreatedAtDesc();
}
