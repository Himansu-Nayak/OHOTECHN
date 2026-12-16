package com.ohotech.backend.repository;

import com.ohotech.backend.entity.WorkforceTeam;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface WorkforceTeamRepository extends JpaRepository<WorkforceTeam, Long> {
    Optional<WorkforceTeam> findBySlug(String slug);
    Optional<WorkforceTeam> findByNameIgnoreCase(String name);
    List<WorkforceTeam> findAllByOrderByCreatedAtDesc();
}
