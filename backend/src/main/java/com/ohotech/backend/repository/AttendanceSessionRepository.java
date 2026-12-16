package com.ohotech.backend.repository;

import com.ohotech.backend.entity.AttendanceSession;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AttendanceSessionRepository extends JpaRepository<AttendanceSession, Long> {
    Optional<AttendanceSession> findBySessionId(String sessionId);
    List<AttendanceSession> findByUserIdOrderByLoginAtDesc(Long userId);
    List<AttendanceSession> findByUserIdAndStatus(Long userId, AttendanceSession.SessionStatus status);
    List<AttendanceSession> findAllByOrderByLoginAtDesc();
}
