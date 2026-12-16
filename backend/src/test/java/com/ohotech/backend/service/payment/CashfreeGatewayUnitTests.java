package com.ohotech.backend.service.payment;

import com.ohotech.backend.entity.Order;
import com.ohotech.backend.entity.User;
import com.ohotech.backend.exception.BadRequestException;
import com.ohotech.backend.repository.*;
import com.ohotech.backend.service.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.test.util.ReflectionTestUtils;
import org.springframework.test.web.client.MockRestServiceServer;
import org.springframework.web.client.RestTemplate;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.mock;
import static org.springframework.test.web.client.match.MockRestRequestMatchers.*;
import static org.springframework.test.web.client.response.MockRestResponseCreators.*;

class CashfreeGatewayUnitTests {

    private CashfreeGateway gateway;
    private MockRestServiceServer mockServer;
    private Order sampleOrder;

    @BeforeEach
    void setUp() {
        gateway = new CashfreeGateway(
                mock(PaymentRepository.class),
                mock(OrderRepository.class),
                mock(WebhookEventRepository.class),
                mock(SubscriptionRepository.class),
                mock(LicenseRepository.class),
                mock(CartService.class),
                mock(NotificationService.class),
                mock(EmailService.class),
                mock(EmailTemplateService.class),
                mock(AuditService.class)
        );
        RestTemplate rt = new RestTemplate();
        mockServer = MockRestServiceServer.createServer(rt);
        gateway.setRestTemplate(rt);

        ReflectionTestUtils.setField(gateway, "enabled", true);
        ReflectionTestUtils.setField(gateway, "testMode", false);
        ReflectionTestUtils.setField(gateway, "apiVersion", "2025-01-01");
        ReflectionTestUtils.setField(gateway, "frontendUrl", "https://ohotechn.com");
        ReflectionTestUtils.setField(gateway, "backendUrl", "https://api.ohotechn.com");

        User user = User.builder().id(42L).name("Test Buyer").email("buyer@ohotechn.com").build();
        sampleOrder = Order.builder()
                .id(101L)
                .user(user)
                .totalAmount(new BigDecimal("52000.00"))
                .contactPhone("+91 7077705885")
                .build();
    }

    @Test
    void productionOrderCreationSucceedsWithOfficialHeaders() {
        ReflectionTestUtils.setField(gateway, "environment", "PRODUCTION");
        ReflectionTestUtils.setField(gateway, "clientId", "134622058f170bb82c5576251370226431");
        ReflectionTestUtils.setField(gateway, "clientSecret", "cfsk_ma_prod_dummy_secret_key_1234567890");

        mockServer.expect(requestTo("https://api.cashfree.com/pg/orders"))
                .andExpect(method(HttpMethod.POST))
                .andExpect(header("x-client-id", "134622058f170bb82c5576251370226431"))
                .andExpect(header("x-client-secret", "cfsk_ma_prod_dummy_secret_key_1234567890"))
                .andExpect(header("x-api-version", "2025-01-01"))
                .andExpect(header("Accept", "application/json"))
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.order_amount").value(52000.00))
                .andExpect(jsonPath("$.order_currency").value("INR"))
                .andRespond(withSuccess("{\"order_id\":\"cf_ord_101_123\",\"payment_session_id\":\"session_prod_abc123\"}", MediaType.APPLICATION_JSON));

        var res = gateway.createCashfreeOrderSession(sampleOrder, "+91 7077705885");
        assertEquals("session_prod_abc123", res.paymentSessionId);
        assertEquals("production", res.environment);
        mockServer.verify();
    }

    @Test
    void sandboxOrderCreationTargetsSandboxEndpoint() {
        ReflectionTestUtils.setField(gateway, "environment", "SANDBOX");
        ReflectionTestUtils.setField(gateway, "clientId", "TEST1234567890");
        ReflectionTestUtils.setField(gateway, "clientSecret", "cfsk_ma_test_dummy_secret_key_1234567890");

        mockServer.expect(requestTo("https://sandbox.cashfree.com/pg/orders"))
                .andExpect(method(HttpMethod.POST))
                .andRespond(withSuccess("{\"order_id\":\"cf_ord_101_456\",\"payment_session_id\":\"session_sbx_xyz789\"}", MediaType.APPLICATION_JSON));

        var res = gateway.createCashfreeOrderSession(sampleOrder, "+91 7077705885");
        assertEquals("session_sbx_xyz789", res.paymentSessionId);
        assertEquals("sandbox", res.environment);
        mockServer.verify();
    }

    @Test
    void missingClientIdThrowsWithoutSimulationFallback() {
        ReflectionTestUtils.setField(gateway, "environment", "PRODUCTION");
        ReflectionTestUtils.setField(gateway, "clientId", "");
        ReflectionTestUtils.setField(gateway, "clientSecret", "cfsk_ma_prod_dummy_secret");

        BadRequestException ex = assertThrows(BadRequestException.class,
                () -> gateway.createCashfreeOrderSession(sampleOrder, "+91 7077705885"));
        assertTrue(ex.getMessage().contains("not configured"));
    }

    @Test
    void missingClientSecretThrowsWithoutSimulationFallback() {
        ReflectionTestUtils.setField(gateway, "environment", "PRODUCTION");
        ReflectionTestUtils.setField(gateway, "clientId", "134622058f170bb82c5576251370226431");
        ReflectionTestUtils.setField(gateway, "clientSecret", "");

        BadRequestException ex = assertThrows(BadRequestException.class,
                () -> gateway.createCashfreeOrderSession(sampleOrder, "+91 7077705885"));
        assertTrue(ex.getMessage().contains("not configured"));
    }

    @Test
    void sandboxSecretInProductionFailsFast() {
        ReflectionTestUtils.setField(gateway, "environment", "PRODUCTION");
        ReflectionTestUtils.setField(gateway, "clientId", "TEST123456");
        ReflectionTestUtils.setField(gateway, "clientSecret", "cfsk_ma_test_secret");

        BadRequestException ex = assertThrows(BadRequestException.class,
                () -> gateway.createCashfreeOrderSession(sampleOrder, "+91 7077705885"));
        assertTrue(ex.getMessage().contains("mismatch"));
    }

    @Test
    void productionSecretInSandboxFailsFast() {
        ReflectionTestUtils.setField(gateway, "environment", "SANDBOX");
        ReflectionTestUtils.setField(gateway, "clientId", "134622058f170bb82c5576251370226431");
        ReflectionTestUtils.setField(gateway, "clientSecret", "cfsk_ma_prod_secret");

        BadRequestException ex = assertThrows(BadRequestException.class,
                () -> gateway.createCashfreeOrderSession(sampleOrder, "+91 7077705885"));
        assertTrue(ex.getMessage().contains("mismatch"));
    }

    @Test
    void blankApiVersionDefaultsTo20250101() {
        ReflectionTestUtils.setField(gateway, "environment", "PRODUCTION");
        ReflectionTestUtils.setField(gateway, "clientId", "134622058f170bb82c5576251370226431");
        ReflectionTestUtils.setField(gateway, "clientSecret", "cfsk_ma_prod_dummy_secret");
        ReflectionTestUtils.setField(gateway, "apiVersion", " ");

        mockServer.expect(requestTo("https://api.cashfree.com/pg/orders"))
                .andExpect(header("x-api-version", "2025-01-01"))
                .andRespond(withSuccess("{\"order_id\":\"cf_ord_101\",\"payment_session_id\":\"sess_123\"}", MediaType.APPLICATION_JSON));

        var res = gateway.createCashfreeOrderSession(sampleOrder, "+91 7077705885");
        assertEquals("sess_123", res.paymentSessionId);
        mockServer.verify();
    }

    @Test
    void cashfree401MapsToCleanAuthErrorWithoutLeakingSecret() {
        ReflectionTestUtils.setField(gateway, "environment", "PRODUCTION");
        ReflectionTestUtils.setField(gateway, "clientId", "bad_client_id");
        ReflectionTestUtils.setField(gateway, "clientSecret", "cfsk_ma_prod_secret_do_not_leak");

        mockServer.expect(requestTo("https://api.cashfree.com/pg/orders"))
                .andRespond(withStatus(HttpStatus.UNAUTHORIZED)
                        .contentType(MediaType.APPLICATION_JSON)
                        .body("{\"message\":\"authentication Failed\",\"code\":\"request_failed\",\"type\":\"authentication_error\"}"));

        BadRequestException ex = assertThrows(BadRequestException.class,
                () -> gateway.createCashfreeOrderSession(sampleOrder, "+91 7077705885"));
        assertTrue(ex.getMessage().contains("authentication failed"));
        assertFalse(ex.getMessage().contains("cfsk_ma_prod_secret_do_not_leak"));
        mockServer.verify();
    }

    @Test
    void cashfree400MapsToOrderError() {
        ReflectionTestUtils.setField(gateway, "environment", "PRODUCTION");
        ReflectionTestUtils.setField(gateway, "clientId", "134622058f170bb82c5576251370226431");
        ReflectionTestUtils.setField(gateway, "clientSecret", "cfsk_ma_prod_secret");

        mockServer.expect(requestTo("https://api.cashfree.com/pg/orders"))
                .andRespond(withBadRequest()
                        .contentType(MediaType.APPLICATION_JSON)
                        .body("{\"message\":\"order_amount is invalid\",\"code\":\"order_amount_invalid\"}"));

        BadRequestException ex = assertThrows(BadRequestException.class,
                () -> gateway.createCashfreeOrderSession(sampleOrder, "+91 7077705885"));
        assertTrue(ex.getMessage().contains("order_amount is invalid"));
        mockServer.verify();
    }

    @Test
    void cashfree500MapsToTemporaryUnavailability() {
        ReflectionTestUtils.setField(gateway, "environment", "PRODUCTION");
        ReflectionTestUtils.setField(gateway, "clientId", "134622058f170bb82c5576251370226431");
        ReflectionTestUtils.setField(gateway, "clientSecret", "cfsk_ma_prod_secret");

        mockServer.expect(requestTo("https://api.cashfree.com/pg/orders"))
                .andRespond(withServerError());

        BadRequestException ex = assertThrows(BadRequestException.class,
                () -> gateway.createCashfreeOrderSession(sampleOrder, "+91 7077705885"));
        assertTrue(ex.getMessage().contains("temporarily unavailable"));
        mockServer.verify();
    }

    @Test
    void paymentStatusVerificationReturnsServerSideAmountAndId() {
        ReflectionTestUtils.setField(gateway, "environment", "PRODUCTION");
        ReflectionTestUtils.setField(gateway, "clientId", "134622058f170bb82c5576251370226431");
        ReflectionTestUtils.setField(gateway, "clientSecret", "cfsk_ma_prod_secret");

        mockServer.expect(requestTo("https://api.cashfree.com/pg/orders/cf_ord_101/payments"))
                .andExpect(method(HttpMethod.GET))
                .andExpect(header("Accept", "application/json"))
                .andRespond(withSuccess("[{\"payment_status\":\"SUCCESS\",\"cf_payment_id\":\"987654321\",\"payment_amount\":52000.00,\"payment_currency\":\"INR\"}]", MediaType.APPLICATION_JSON));

        var status = gateway.fetchCashfreePaymentStatus("cf_ord_101");
        assertEquals("SUCCESS", status.paymentStatus);
        assertEquals("987654321", status.cfPaymentId);
        assertEquals(0, new BigDecimal("52000.00").compareTo(status.amount));
        assertEquals("INR", status.currency);
        mockServer.verify();
    }

    @Test
    void commaSeparatedFrontendUrlResolvesToSingleCanonicalReturnUrl() {
        ReflectionTestUtils.setField(gateway, "environment", "PRODUCTION");
        ReflectionTestUtils.setField(gateway, "frontendUrl", "https://www.ohotechn.com, https://ohotechn.com");
        ReflectionTestUtils.setField(gateway, "explicitReturnUrl", "");

        String resolved = gateway.resolveCashfreeReturnUrl();
        assertEquals("https://ohotechn.com/my-products?order_id={order_id}", resolved);
    }

    @Test
    void wwwFrontendUrlNormalizesToCanonicalApexDomain() {
        ReflectionTestUtils.setField(gateway, "environment", "PRODUCTION");
        ReflectionTestUtils.setField(gateway, "frontendUrl", "https://www.ohotechn.com/");
        ReflectionTestUtils.setField(gateway, "explicitReturnUrl", "");

        String resolved = gateway.resolveCashfreeReturnUrl();
        assertEquals("https://ohotechn.com/my-products?order_id={order_id}", resolved);
    }

    @Test
    void explicitReturnUrlWithMultipleUrlsThrows() {
        ReflectionTestUtils.setField(gateway, "environment", "PRODUCTION");
        ReflectionTestUtils.setField(gateway, "explicitReturnUrl", "https://ohotechn.com/my-products?order_id={order_id},https://www.ohotechn.com/my-products?order_id={order_id}");

        assertThrows(BadRequestException.class, () -> gateway.resolveCashfreeReturnUrl());
    }

    @Test
    void explicitReturnUrlWithHttpInProductionThrows() {
        ReflectionTestUtils.setField(gateway, "environment", "PRODUCTION");
        ReflectionTestUtils.setField(gateway, "explicitReturnUrl", "http://ohotechn.com/my-products?order_id={order_id}");

        assertThrows(BadRequestException.class, () -> gateway.resolveCashfreeReturnUrl());
    }

    @Test
    void explicitReturnUrlMissingOrderIdPlaceholderThrows() {
        ReflectionTestUtils.setField(gateway, "environment", "PRODUCTION");
        ReflectionTestUtils.setField(gateway, "explicitReturnUrl", "https://ohotechn.com/my-products");

        assertThrows(BadRequestException.class, () -> gateway.resolveCashfreeReturnUrl());
    }

    @Test
    void explicitReturnUrlWithEncodedPlaceholderThrows() {
        ReflectionTestUtils.setField(gateway, "environment", "PRODUCTION");
        ReflectionTestUtils.setField(gateway, "explicitReturnUrl", "https://ohotechn.com/my-products?order_id=%7Border_id%7D");

        assertThrows(BadRequestException.class, () -> gateway.resolveCashfreeReturnUrl());
    }
}
