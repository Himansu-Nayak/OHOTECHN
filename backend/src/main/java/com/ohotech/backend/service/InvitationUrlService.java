package com.ohotech.backend.service;

import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.util.UriComponentsBuilder;

import java.net.URI;

@Service
public class InvitationUrlService {

    private final String rawBaseUrl;

    public InvitationUrlService(@Value("${app.base-url:}") String rawBaseUrl) {
        this.rawBaseUrl = rawBaseUrl;
    }

    @PostConstruct
    public void validateOnStartup() {
        validateAndNormalizeBaseUrl(this.rawBaseUrl);
    }

    public String getNormalizedBaseUrl() {
        return validateAndNormalizeBaseUrl(this.rawBaseUrl);
    }

    public String buildActivationUrl(String rawToken) {
        if (rawToken == null || rawToken.isBlank()) {
            throw new IllegalArgumentException("Invitation token must not be blank.");
        }
        String baseUrl = validateAndNormalizeBaseUrl(this.rawBaseUrl);
        return UriComponentsBuilder.fromUriString(baseUrl)
                .path("/workforce/accept-invite")
                .queryParam("token", rawToken.trim())
                .build()
                .encode()
                .toUriString();
    }

    public String buildInvitationEmailHtml(String recipientName, String activationUrl) {
        return buildInvitationEmailHtml(recipientName, null, null, null, null, activationUrl);
    }

    public String buildInvitationEmailHtml(
            String recipientName,
            String recipientEmail,
            String employeeCode,
            String designation,
            String teamName,
            String activationUrl
    ) {
        String safeName = escapeHtml(recipientName != null && !recipientName.isBlank() ? recipientName.trim() : "Team Member");
        String safeUrl = escapeHtml(activationUrl);
        String logoUrl = escapeHtml(getNormalizedBaseUrl() + "/OHO_TECH_LOGO.png");

        StringBuilder infoRows = new StringBuilder();
        appendInfoRow(infoRows, "Employee Name", safeName);
        if (recipientEmail != null && !recipientEmail.isBlank()) {
            appendInfoRow(infoRows, "Work Email", escapeHtml(recipientEmail.trim()));
        }
        if (employeeCode != null && !employeeCode.isBlank()) {
            appendInfoRow(infoRows, "Employee Code", escapeHtml(employeeCode.trim()));
        }
        if (designation != null && !designation.isBlank()) {
            appendInfoRow(infoRows, "Designation", escapeHtml(designation.trim()));
        }
        if (teamName != null && !teamName.isBlank()) {
            appendInfoRow(infoRows, "Assigned Team", escapeHtml(teamName.trim()));
        }

        return "<!DOCTYPE html>"
                + "<html lang=\"en\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\">"
                + "<title>Welcome to OHO TECH</title></head>"
                + "<body style=\"margin:0;padding:0;background-color:#F5F2EC;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111111;\">"
                + "<table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"background-color:#F5F2EC;padding:24px 12px;\">"
                + "<tr><td align=\"center\">"
                + "<table role=\"presentation\" width=\"600\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"max-width:600px;width:100%;background-color:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E5E0D8;\">"
                + "<tr><td style=\"background-color:#111111;padding:28px 32px;border-bottom:3px solid #FF9B36;\">"
                + "<table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\"><tr>"
                + "<td valign=\"middle\"><img src=\"" + logoUrl + "\" alt=\"OHO TECH Logo\" width=\"132\" style=\"display:block;height:auto;border:0;\" /></td>"
                + "<td align=\"right\" valign=\"middle\" style=\"font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#FF9B36;font-weight:700;\">WORKFORCE PORTAL</td>"
                + "</tr></table></td></tr>"
                + "<tr><td style=\"padding:32px 32px 24px;\">"
                + "<h1 style=\"margin:0 0 12px;font-size:22px;line-height:1.3;color:#111111;font-weight:700;\">Welcome to the OHO TECH Team</h1>"
                + "<p style=\"margin:0 0 14px;font-size:15px;line-height:1.6;color:#2D2A26;\">Hello <strong>" + safeName + "</strong>,</p>"
                + "<p style=\"margin:0 0 20px;font-size:14px;line-height:1.65;color:#4A4640;\">You have been invited by <strong>COGNISOFTO TECHNOLOGIES PRIVATE LIMITED</strong> (OHO TECH) to activate your official Employee Workspace for attendance, assigned tasks, daily updates, and employment documents.</p>"
                + "<table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"background-color:#F8F6F2;border:1px solid #E5E0D8;border-radius:10px;margin:0 0 24px;\">"
                + infoRows
                + "</table>"
                + "<table role=\"presentation\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"margin:0 0 20px;\"><tr>"
                + "<td align=\"center\" bgcolor=\"#FF9B36\" style=\"border-radius:10px;\">"
                + "<a href=\"" + safeUrl + "\" target=\"_blank\" style=\"display:inline-block;padding:14px 28px;font-size:14px;font-weight:700;color:#111111;text-decoration:none;border-radius:10px;\">Activate Employee Account</a>"
                + "</td></tr></table>"
                + "<p style=\"margin:0 0 16px;font-size:12px;line-height:1.5;color:#525252;word-break:break-all;\">If the button does not work, copy and open this link:<br/><a href=\"" + safeUrl + "\" style=\"color:#B45309;text-decoration:underline;\">" + safeUrl + "</a></p>"
                + "<table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"background-color:#FFF8EF;border:1px solid #F3D0A1;border-radius:8px;margin:0 0 14px;\"><tr><td style=\"padding:12px 14px;font-size:12px;line-height:1.5;color:#4A4640;\"><strong style=\"color:#111111;\">72-Hour Expiry Notice:</strong> This activation link expires 72 hours after issuance and can be used only once.</td></tr></table>"
                + "<table role=\"presentation\" width=\"100%\" cellpadding=\"0\" cellspacing=\"0\" border=\"0\" style=\"background-color:#F8F6F2;border:1px solid #E5E0D8;border-radius:8px;\"><tr><td style=\"padding:12px 14px;font-size:12px;line-height:1.5;color:#4A4640;\"><strong style=\"color:#111111;\">Security Notice:</strong> Never share or forward this invitation link. OHO TECH will never ask for your password by email.</td></tr></table>"
                + "</td></tr>"
                + "<tr><td style=\"background-color:#111111;padding:20px 32px;color:#C5BDB2;font-size:11px;line-height:1.6;\">"
                + "<strong style=\"color:#FFFFFF;\">COGNISOFTO TECHNOLOGIES PRIVATE LIMITED</strong> · OHO TECH<br/>"
                + "Website: <a href=\"https://ohotechn.com\" style=\"color:#FF9B36;text-decoration:none;\">https://ohotechn.com</a> · Email: <a href=\"mailto:cognisoftoho@gmail.com\" style=\"color:#FF9B36;text-decoration:none;\">cognisoftoho@gmail.com</a> · Phone: +91 7077705885"
                + "</td></tr>"
                + "</table></td></tr></table></body></html>";
    }

    private static void appendInfoRow(StringBuilder sb, String label, String value) {
        sb.append("<tr>")
                .append("<td style=\"padding:8px 14px;font-size:12px;color:#68635D;border-bottom:1px solid #ECE8E1;width:38%;\">")
                .append(label)
                .append("</td>")
                .append("<td style=\"padding:8px 14px;font-size:12px;font-weight:600;color:#111111;border-bottom:1px solid #ECE8E1;\">")
                .append(value)
                .append("</td></tr>");
    }

    public String buildInvitationEmailText(String recipientName, String activationUrl) {
        String safeName = recipientName != null && !recipientName.isBlank() ? recipientName.trim() : "Team Member";
        return "Hello " + safeName + ",\n\n"
                + "You have been invited to join the OHO TECH Workforce Workspace (COGNISOFTO TECHNOLOGIES PRIVATE LIMITED).\n"
                + "Please activate your account within 72 hours using the link below:\n\n"
                + activationUrl + "\n";
    }

    public static String validateAndNormalizeBaseUrl(String candidate) {
        if (candidate == null || candidate.isBlank()) {
            throw new IllegalStateException("APP_BASE_URL (app.base-url) must be configured and non-empty.");
        }
        String trimmed = candidate.trim();
        if (trimmed.contains(",") || trimmed.contains(" ")) {
            throw new IllegalStateException("APP_BASE_URL (app.base-url) must contain exactly one origin, not a comma-separated list.");
        }
        URI uri;
        try {
            uri = URI.create(trimmed);
        } catch (IllegalArgumentException e) {
            throw new IllegalStateException("APP_BASE_URL (app.base-url) is malformed: " + trimmed, e);
        }
        String scheme = uri.getScheme();
        if (scheme == null || (!scheme.equalsIgnoreCase("http") && !scheme.equalsIgnoreCase("https"))) {
            throw new IllegalStateException("APP_BASE_URL (app.base-url) must use http or https scheme.");
        }
        if (uri.getHost() == null || uri.getHost().isBlank()) {
            throw new IllegalStateException("APP_BASE_URL (app.base-url) must include a valid hostname.");
        }
        if (uri.getRawQuery() != null || uri.getRawFragment() != null) {
            throw new IllegalStateException("APP_BASE_URL (app.base-url) must not include query parameters or fragments.");
        }
        String normalized = trimmed;
        while (normalized.endsWith("/")) {
            normalized = normalized.substring(0, normalized.length() - 1);
        }
        return normalized;
    }

    private static String escapeHtml(String v) {
        if (v == null) return "";
        return v.replace("&", "&amp;")
                .replace("<", "&lt;")
                .replace(">", "&gt;")
                .replace("\"", "&quot;")
                .replace("'", "&#39;");
    }
}
