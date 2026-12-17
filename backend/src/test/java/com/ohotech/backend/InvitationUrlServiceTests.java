package com.ohotech.backend;

import com.ohotech.backend.service.InvitationUrlService;
import org.junit.jupiter.api.Test;

import java.net.URI;

import static org.junit.jupiter.api.Assertions.*;

class InvitationUrlServiceTests {

    @Test
    void canonicalDomainGeneratesExactSingleOriginUrl() {
        InvitationUrlService svc = new InvitationUrlService("https://ohotechn.com");
        svc.validateOnStartup();
        String url = svc.buildActivationUrl("tok_123_ABC");
        assertEquals("https://ohotechn.com/workforce/accept-invite?token=tok_123_ABC", url);
        assertFalse(url.contains(","));
        URI parsed = URI.create(url);
        assertEquals("https", parsed.getScheme());
        assertEquals("ohotechn.com", parsed.getHost());
        assertEquals("/workforce/accept-invite", parsed.getPath());
        assertEquals("token=tok_123_ABC", parsed.getRawQuery());
    }

    @Test
    void wwwDomainAndTrailingSlashNormalizeCleanly() {
        InvitationUrlService svc = new InvitationUrlService("https://www.ohotechn.com///");
        assertEquals("https://www.ohotechn.com", svc.getNormalizedBaseUrl());
        String url = svc.buildActivationUrl("abc-xyz");
        assertEquals("https://www.ohotechn.com/workforce/accept-invite?token=abc-xyz", url);
    }

    @Test
    void commaSeparatedCorsOriginsAreRejectedForAppBaseUrl() {
        InvitationUrlService svc = new InvitationUrlService("https://ohotechn.com,https://www.ohotechn.com");
        IllegalStateException ex = assertThrows(IllegalStateException.class, svc::validateOnStartup);
        assertTrue(ex.getMessage().contains("single origin") || ex.getMessage().contains("comma-separated"));
        assertThrows(IllegalStateException.class, () -> svc.buildActivationUrl("tok_123"));
    }

    @Test
    void emptyAndMalformedBaseUrlsAreRejected() {
        assertThrows(IllegalStateException.class, () -> new InvitationUrlService("").validateOnStartup());
        assertThrows(IllegalStateException.class, () -> new InvitationUrlService("   ").validateOnStartup());
        assertThrows(IllegalStateException.class, () -> new InvitationUrlService("ftp://ohotechn.com").validateOnStartup());
        assertThrows(IllegalStateException.class, () -> new InvitationUrlService("ohotechn.com").validateOnStartup());
        assertThrows(IllegalStateException.class, () -> new InvitationUrlService("https://ohotechn.com?foo=bar").validateOnStartup());
    }

    @Test
    void htmlAndPlainTextEmailContainExactValidatedUrl() {
        InvitationUrlService svc = new InvitationUrlService("https://ohotechn.com/");
        String url = svc.buildActivationUrl("secureToken_987");
        String html = svc.buildInvitationEmailHtml("Aarav Sharma", url);
        String text = svc.buildInvitationEmailText("Aarav Sharma", url);

        assertTrue(html.contains("href=\"https://ohotechn.com/workforce/accept-invite?token=secureToken_987\""));
        assertTrue(html.contains("Activate Employee Account"));
        assertFalse(html.contains("https://ohotechn.com,https://www.ohotechn.com"));
        assertTrue(text.contains("https://ohotechn.com/workforce/accept-invite?token=secureToken_987"));
        assertFalse(text.contains("https://ohotechn.com,https://www.ohotechn.com"));
    }
}
