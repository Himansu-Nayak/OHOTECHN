package com.ohotech.backend.repository;

import com.ohotech.backend.entity.AttendanceCorrectionRequest;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AttendanceCorrectionRequestRepository extends JpaRepository<AttendanceCorrectionRequest, Long> {
    List<AttendanceCorrectionRequest> findByEmployeeUserIdOrderByCreatedAtDesc(Long employeeUserId);
    List<AttendanceCorrectionRequest> findByStatusOrderByCreatedAtDesc(AttendanceCorrectionRequest.CorrectionStatus status);
    List<AttendanceCorrectionRequest> findAllByOrderByCreatedAtDesc();
}
