package com.ohotech.backend.controller;

import com.ohotech.backend.dto.WorkforceDtos;
import com.ohotech.backend.service.WorkforceService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/workforce/invitations")
@RequiredArgsConstructor
public class WorkforceInvitationController {

    private final WorkforceService workforceService;

    @PostMapping("/accept")
    public ResponseEntity<WorkforceDtos.EmployeeView> acceptInvitation(
            @Valid @RequestBody WorkforceDtos.AcceptInviteRequest req
    ) {
        return ResponseEntity.ok(workforceService.acceptInvitation(req));
    }
}
