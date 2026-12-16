package com.ohotech.backend.repository;

import com.ohotech.backend.entity.EmployeeNote;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EmployeeNoteRepository extends JpaRepository<EmployeeNote, Long> {
    List<EmployeeNote> findByAuthorUserIdAndScopeOrderByUpdatedAtDesc(Long authorUserId, EmployeeNote.NoteScope scope);
    List<EmployeeNote> findByTaskIdAndScopeOrderByCreatedAtDesc(Long taskId, EmployeeNote.NoteScope scope);
    List<EmployeeNote> findByEmployeeUserIdAndScopeOrderByUpdatedAtDesc(Long employeeUserId, EmployeeNote.NoteScope scope);
    List<EmployeeNote> findByScopeOrderByUpdatedAtDesc(EmployeeNote.NoteScope scope);
    List<EmployeeNote> findAllByOrderByUpdatedAtDesc();
}
