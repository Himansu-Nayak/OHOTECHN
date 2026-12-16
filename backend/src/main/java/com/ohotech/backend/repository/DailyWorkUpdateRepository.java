package com.ohotech.backend.repository;

import com.ohotech.backend.entity.DailyWorkUpdate;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DailyWorkUpdateRepository extends JpaRepository<DailyWorkUpdate, Long> {
    List<DailyWorkUpdate> findByEmployeeUserIdOrderByReportDateDescCreatedAtDesc(Long employeeUserId);
    List<DailyWorkUpdate> findByTeamIdOrderByReportDateDescCreatedAtDesc(Long teamId);
    List<DailyWorkUpdate> findAllByOrderByReportDateDescCreatedAtDesc();
}
