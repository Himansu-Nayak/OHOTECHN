package com.ohotech.backend.repository;

import com.ohotech.backend.entity.OfferLetter;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface OfferLetterRepository extends JpaRepository<OfferLetter, Long> {
    Optional<OfferLetter> findByOfferCode(String offerCode);
    List<OfferLetter> findByEmployeeUserIdOrderByCreatedAtDesc(Long employeeUserId);
    List<OfferLetter> findAllByOrderByCreatedAtDesc();
}
