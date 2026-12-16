package com.ohotech.backend.repository;

import com.ohotech.backend.entity.EmployeeProfile;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface EmployeeProfileRepository extends JpaRepository<EmployeeProfile, Long> {
    Optional<EmployeeProfile> findByUserId(Long userId);
    Optional<EmployeeProfile> findByEmployeeCode(String employeeCode);
    Optional<EmployeeProfile> findByInvitationTokenHash(String invitationTokenHash);
    List<EmployeeProfile> findByTeamIdOrderByCreatedAtDesc(Long teamId);
    List<EmployeeProfile> findAllByOrderByCreatedAtDesc();
    long countByTeamId(Long teamId);
}
