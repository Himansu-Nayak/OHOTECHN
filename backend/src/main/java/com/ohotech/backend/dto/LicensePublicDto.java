package com.ohotech.backend.dto;

import com.ohotech.backend.entity.LicenseStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class LicensePublicDto {
    private Long id;
    private String licenseKey;
    private LicenseStatus status;
    private Long productId;
    private String productName;
    private String productSlug;
    private String planName;
    private Integer activationLimit;
    private Integer activationCount;
    private LocalDateTime issuedAt;
    private LocalDateTime expiresAt;
    private LocalDateTime revokedAt;
}
