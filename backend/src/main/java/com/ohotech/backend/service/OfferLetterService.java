package com.ohotech.backend.service;

import com.lowagie.text.Document;
import com.lowagie.text.Element;
import com.lowagie.text.Font;
import com.lowagie.text.FontFactory;
import com.lowagie.text.PageSize;
import com.lowagie.text.Paragraph;
import com.lowagie.text.Phrase;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import com.ohotech.backend.dto.WorkforceDtos;
import com.ohotech.backend.entity.EmployeeProfile;
import com.ohotech.backend.entity.NotificationCategory;
import com.ohotech.backend.entity.NotificationType;
import com.ohotech.backend.entity.OfferLetter;
import com.ohotech.backend.entity.User;
import com.ohotech.backend.exception.BadRequestException;
import com.ohotech.backend.exception.ResourceNotFoundException;
import com.ohotech.backend.repository.EmployeeProfileRepository;
import com.ohotech.backend.repository.OfferLetterRepository;
import com.ohotech.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.awt.Color;
import java.io.ByteArrayOutputStream;
import java.time.Instant;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class OfferLetterService {

    private static final DateTimeFormatter DATE_FMT = DateTimeFormatter.ofPattern("dd MMM yyyy");
    private static final ZoneId IST = ZoneId.of("Asia/Kolkata");

    private final OfferLetterRepository offerLetterRepository;
    private final EmployeeProfileRepository employeeProfileRepository;
    private final UserRepository userRepository;
    private final AuditService auditService;
    private final NotificationService notificationService;
    private final EmailService emailService;

    @Transactional
    public OfferLetter createDraft(User actor, WorkforceDtos.CreateOfferLetterRequest req) {
        EmployeeProfile profile = employeeProfileRepository.findById(req.employeeProfileId())
                .orElseThrow(() -> new ResourceNotFoundException("EmployeeProfile", "id", req.employeeProfileId()));
        User employeeUser = userRepository.findById(profile.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", profile.getUserId()));

        validateOfferFields(
                employeeUser.getName(),
                employeeUser.getEmail(),
                req.roleTitle(),
                req.teamName(),
                req.employmentType(),
                req.joiningDate(),
                req.compensationSummary(),
                req.workLocation(),
                req.signatoryName(),
                req.signatoryTitle()
        );

        OfferLetter offer = new OfferLetter();
        offer.setOfferCode("OHO-OFR-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        offer.setEmployeeProfileId(profile.getId());
        offer.setEmployeeUserId(employeeUser.getId());
        offer.setCandidateName(employeeUser.getName());
        offer.setCandidateEmail(employeeUser.getEmail());
        offer.setRoleTitle(req.roleTitle().trim());
        offer.setTeamName(req.teamName().trim());
        offer.setEmploymentType(req.employmentType().trim());
        offer.setJoiningDate(req.joiningDate());
        offer.setCompensationSummary(req.compensationSummary().trim());
        offer.setWorkLocation(req.workLocation().trim());
        offer.setProbationTerms(req.probationTerms() != null ? req.probationTerms().trim() : null);
        offer.setAdditionalTerms(req.additionalTerms() != null ? req.additionalTerms().trim() : null);
        offer.setSignatoryName(req.signatoryName().trim());
        offer.setSignatoryTitle(req.signatoryTitle().trim());
        offer.setExpiresAt(req.expiresAt());
        offer.setStatus(OfferLetter.OfferStatus.DRAFT);
        offer.setCreatedByUserId(actor.getId());

        OfferLetter saved = offerLetterRepository.save(offer);
        auditService.logUserEvent(actor, "OFFER_LETTER_CREATED", "OfferLetter", String.valueOf(saved.getId()),
                "Created offer letter draft " + saved.getOfferCode() + " for " + saved.getCandidateEmail());
        return saved;
    }

    @Transactional
    public OfferLetter submitForApproval(User actor, Long offerId) {
        OfferLetter offer = getOfferOrThrow(offerId);
        validateOfferEntity(offer);
        if (offer.getStatus() != OfferLetter.OfferStatus.DRAFT) {
            throw new BadRequestException("Only DRAFT offer letters can be submitted for approval.");
        }
        offer.setStatus(OfferLetter.OfferStatus.AWAITING_APPROVAL);
        OfferLetter saved = offerLetterRepository.save(offer);
        auditService.logUserEvent(actor, "OFFER_LETTER_SUBMITTED_FOR_APPROVAL", "OfferLetter", String.valueOf(saved.getId()),
                "Submitted offer " + saved.getOfferCode() + " for approval");
        return saved;
    }

    @Transactional
    public OfferLetter approveOffer(User actor, Long offerId) {
        OfferLetter offer = getOfferOrThrow(offerId);
        validateOfferEntity(offer);
        if (offer.getStatus() != OfferLetter.OfferStatus.DRAFT
                && offer.getStatus() != OfferLetter.OfferStatus.AWAITING_APPROVAL) {
            throw new BadRequestException("Offer letter must be in DRAFT or AWAITING_APPROVAL to be approved.");
        }
        offer.setStatus(OfferLetter.OfferStatus.APPROVED);
        offer.setApprovedByUserId(actor.getId());
        offer.setApprovedAt(Instant.now());
        OfferLetter saved = offerLetterRepository.save(offer);
        auditService.logUserEvent(actor, "OFFER_LETTER_APPROVED", "OfferLetter", String.valueOf(saved.getId()),
                "Approved offer letter " + saved.getOfferCode());
        return saved;
    }

    @Transactional
    public OfferLetter issueOffer(User actor, Long offerId) {
        OfferLetter offer = getOfferOrThrow(offerId);
        validateOfferEntity(offer);
        if (offer.getStatus() != OfferLetter.OfferStatus.APPROVED) {
            throw new BadRequestException("Offer letter must be APPROVED before it can be issued.");
        }
        offer.setStatus(OfferLetter.OfferStatus.ISSUED);
        offer.setIssuedAt(Instant.now());
        OfferLetter saved = offerLetterRepository.save(offer);

        try {
            notificationService.createNotification(
                    saved.getEmployeeUserId(),
                    "Official Offer Letter Issued",
                    "Your offer letter (" + saved.getOfferCode() + ") for " + saved.getRoleTitle() + " is ready for review.",
                    NotificationType.INFO,
                    NotificationCategory.SYSTEM,
                    "/employee"
            );
        } catch (Exception ignored) {}

        try {
            emailService.sendHtmlEmail(
                    saved.getCandidateEmail(),
                    "OHO TECH Offer Letter Issued — " + saved.getOfferCode(),
                    "<p>Dear " + escapeHtml(saved.getCandidateName()) + ",</p>"
                            + "<p>Your official offer letter for <strong>" + escapeHtml(saved.getRoleTitle())
                            + "</strong> (" + escapeHtml(saved.getTeamName()) + ") has been issued by COGNISOFTO TECHNOLOGIES PRIVATE LIMITED.</p>"
                            + "<p>Sign in to your OHO TECH employee workspace to view, download, and respond to your offer letter.</p>"
            );
        } catch (Exception ignored) {}

        auditService.logUserEvent(actor, "OFFER_LETTER_ISSUED", "OfferLetter", String.valueOf(saved.getId()),
                "Issued offer letter " + saved.getOfferCode() + " to " + saved.getCandidateEmail());
        return saved;
    }

    @Transactional
    public OfferLetter withdrawOffer(User actor, Long offerId, String reason) {
        OfferLetter offer = getOfferOrThrow(offerId);
        if (offer.getStatus() == OfferLetter.OfferStatus.ACCEPTED) {
            throw new BadRequestException("Accepted offer letters cannot be withdrawn.");
        }
        offer.setStatus(OfferLetter.OfferStatus.WITHDRAWN);
        offer.setResponseNote(reason);
        OfferLetter saved = offerLetterRepository.save(offer);
        auditService.logUserEvent(actor, "OFFER_LETTER_WITHDRAWN", "OfferLetter", String.valueOf(saved.getId()),
                "Withdrew offer letter " + saved.getOfferCode());
        return saved;
    }

    @Transactional
    public OfferLetter respondToOffer(User employee, Long offerId, WorkforceDtos.RespondOfferRequest req) {
        OfferLetter offer = getOfferOrThrow(offerId);
        if (!offer.getEmployeeUserId().equals(employee.getId())) {
            throw new AccessDeniedException("You are not authorized to respond to this offer letter.");
        }
        if (offer.getStatus() != OfferLetter.OfferStatus.ISSUED) {
            throw new BadRequestException("Only ISSUED offer letters can be accepted or declined.");
        }
        if (offer.getExpiresAt() != null && Instant.now().isAfter(offer.getExpiresAt())) {
            offer.setStatus(OfferLetter.OfferStatus.EXPIRED);
            offerLetterRepository.save(offer);
            throw new BadRequestException("This offer letter has expired.");
        }

        offer.setStatus(Boolean.TRUE.equals(req.accepted())
                ? OfferLetter.OfferStatus.ACCEPTED
                : OfferLetter.OfferStatus.DECLINED);
        offer.setRespondedAt(Instant.now());
        offer.setResponseNote(req.responseNote());
        OfferLetter saved = offerLetterRepository.save(offer);

        auditService.logUserEvent(employee,
                Boolean.TRUE.equals(req.accepted()) ? "OFFER_LETTER_ACCEPTED" : "OFFER_LETTER_DECLINED",
                "OfferLetter",
                String.valueOf(saved.getId()),
                "Employee responded to offer " + saved.getOfferCode() + " with status " + saved.getStatus());
        return saved;
    }

    @Transactional(readOnly = true)
    public List<OfferLetter> listAllForAdmin() {
        return offerLetterRepository.findAllByOrderByCreatedAtDesc();
    }

    @Transactional(readOnly = true)
    public List<OfferLetter> listForEmployee(Long employeeUserId) {
        return offerLetterRepository.findByEmployeeUserIdOrderByCreatedAtDesc(employeeUserId).stream()
                .filter(o -> o.getStatus() == OfferLetter.OfferStatus.ISSUED
                        || o.getStatus() == OfferLetter.OfferStatus.ACCEPTED
                        || o.getStatus() == OfferLetter.OfferStatus.DECLINED
                        || o.getStatus() == OfferLetter.OfferStatus.EXPIRED
                        || o.getStatus() == OfferLetter.OfferStatus.WITHDRAWN)
                .toList();
    }

    @Transactional(readOnly = true)
    public byte[] renderOfferPdf(User requester, Long offerId, boolean isAdmin) {
        OfferLetter offer = getOfferOrThrow(offerId);
        if (!isAdmin && !offer.getEmployeeUserId().equals(requester.getId())) {
            throw new AccessDeniedException("Access denied to offer letter PDF.");
        }
        if (!isAdmin && (offer.getStatus() == OfferLetter.OfferStatus.DRAFT
                || offer.getStatus() == OfferLetter.OfferStatus.AWAITING_APPROVAL
                || offer.getStatus() == OfferLetter.OfferStatus.APPROVED)) {
            throw new AccessDeniedException("Offer letter is not yet issued.");
        }

        try (ByteArrayOutputStream baos = new ByteArrayOutputStream()) {
            Document doc = new Document(PageSize.A4, 48, 48, 48, 48);
            PdfWriter.getInstance(doc, baos);
            doc.open();

            Font brandFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 16, new Color(17, 17, 17));
            Font subBrandFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 9, new Color(217, 119, 6));
            Font headingFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 13, new Color(17, 17, 17));
            Font bodyFont = FontFactory.getFont(FontFactory.HELVETICA, 10, new Color(34, 34, 34));
            Font boldFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 10, new Color(17, 17, 17));
            Font mutedFont = FontFactory.getFont(FontFactory.HELVETICA, 9, new Color(100, 100, 100));

            Paragraph company = new Paragraph("COGNISOFTO TECHNOLOGIES PRIVATE LIMITED", brandFont);
            doc.add(company);
            Paragraph brandTag = new Paragraph("OHO TECH · https://ohotechn.com · cognisoftoho@gmail.com · +91 7077705885", subBrandFont);
            brandTag.setSpacingAfter(14);
            doc.add(brandTag);

            Paragraph title = new Paragraph("OFFER OF EMPLOYMENT", headingFont);
            title.setAlignment(Element.ALIGN_LEFT);
            title.setSpacingAfter(6);
            doc.add(title);

            String issuedLabel = offer.getIssuedAt() != null
                    ? DATE_FMT.format(offer.getIssuedAt().atZone(IST).toLocalDate())
                    : "Pending Issue (" + offer.getStatus().name() + ")";
            Paragraph meta = new Paragraph("Reference: " + offer.getOfferCode() + "   |   Date: " + issuedLabel, mutedFont);
            meta.setSpacingAfter(14);
            doc.add(meta);

            Paragraph salutation = new Paragraph("Dear " + offer.getCandidateName() + ",", bodyFont);
            salutation.setSpacingAfter(8);
            doc.add(salutation);

            Paragraph intro = new Paragraph(
                    "We are pleased to extend an offer of employment with COGNISOFTO TECHNOLOGIES PRIVATE LIMITED (OHO TECH) "
                            + "under the terms summarized below.",
                    bodyFont
            );
            intro.setSpacingAfter(12);
            doc.add(intro);

            PdfPTable table = new PdfPTable(2);
            table.setWidthPercentage(100);
            table.setWidths(new float[]{34f, 66f});
            table.setSpacingAfter(14);

            addTableRow(table, "Candidate", offer.getCandidateName() + " (" + offer.getCandidateEmail() + ")", boldFont, bodyFont);
            addTableRow(table, "Position / Role", offer.getRoleTitle(), boldFont, bodyFont);
            addTableRow(table, "Team / Department", offer.getTeamName(), boldFont, bodyFont);
            addTableRow(table, "Employment Type", offer.getEmploymentType(), boldFont, bodyFont);
            addTableRow(table, "Joining Date", DATE_FMT.format(offer.getJoiningDate()), boldFont, bodyFont);
            addTableRow(table, "Work Location", offer.getWorkLocation(), boldFont, bodyFont);
            addTableRow(table, "Compensation", offer.getCompensationSummary(), boldFont, bodyFont);
            if (offer.getProbationTerms() != null && !offer.getProbationTerms().isBlank()) {
                addTableRow(table, "Probation Terms", offer.getProbationTerms(), boldFont, bodyFont);
            }
            if (offer.getAdditionalTerms() != null && !offer.getAdditionalTerms().isBlank()) {
                addTableRow(table, "Additional Terms", offer.getAdditionalTerms(), boldFont, bodyFont);
            }
            doc.add(table);

            Paragraph closing = new Paragraph(
                    "Please review the terms above and indicate your acceptance or response through your OHO TECH Employee Workspace.",
                    bodyFont
            );
            closing.setSpacingAfter(18);
            doc.add(closing);

            Paragraph sigHeader = new Paragraph("Authorized Signatory", mutedFont);
            doc.add(sigHeader);
            Paragraph sigName = new Paragraph(offer.getSignatoryName(), boldFont);
            doc.add(sigName);
            Paragraph sigTitle = new Paragraph(offer.getSignatoryTitle() + " — COGNISOFTO TECHNOLOGIES PRIVATE LIMITED", bodyFont);
            doc.add(sigTitle);

            doc.close();
            return baos.toByteArray();
        } catch (Exception e) {
            throw new IllegalStateException("Failed to generate offer letter PDF", e);
        }
    }

    private void addTableRow(PdfPTable table, String label, String value, Font labelFont, Font valueFont) {
        PdfPCell c1 = new PdfPCell(new Phrase(label, labelFont));
        c1.setPadding(6);
        c1.setBackgroundColor(new Color(248, 246, 242));
        table.addCell(c1);

        PdfPCell c2 = new PdfPCell(new Phrase(value != null ? value : "-", valueFont));
        c2.setPadding(6);
        table.addCell(c2);
    }

    private OfferLetter getOfferOrThrow(Long offerId) {
        return offerLetterRepository.findById(offerId)
                .orElseThrow(() -> new ResourceNotFoundException("OfferLetter", "id", offerId));
    }

    private void validateOfferEntity(OfferLetter o) {
        validateOfferFields(
                o.getCandidateName(),
                o.getCandidateEmail(),
                o.getRoleTitle(),
                o.getTeamName(),
                o.getEmploymentType(),
                o.getJoiningDate(),
                o.getCompensationSummary(),
                o.getWorkLocation(),
                o.getSignatoryName(),
                o.getSignatoryTitle()
        );
    }

    private void validateOfferFields(
            String candidateName,
            String candidateEmail,
            String roleTitle,
            String teamName,
            String employmentType,
            java.time.LocalDate joiningDate,
            String compensationSummary,
            String workLocation,
            String signatoryName,
            String signatoryTitle
    ) {
        if (isBlank(candidateName) || isBlank(candidateEmail) || isBlank(roleTitle)
                || isBlank(teamName) || isBlank(employmentType) || joiningDate == null
                || isBlank(compensationSummary) || isBlank(workLocation)
                || isBlank(signatoryName) || isBlank(signatoryTitle)) {
            throw new BadRequestException("All mandatory offer letter fields (candidate, role, team, employment type, joining date, compensation, work location, signatory) must be provided.");
        }
    }

    private boolean isBlank(String v) {
        return v == null || v.trim().isEmpty();
    }

    private String escapeHtml(String v) {
        if (v == null) return "";
        return v.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;");
    }
}
