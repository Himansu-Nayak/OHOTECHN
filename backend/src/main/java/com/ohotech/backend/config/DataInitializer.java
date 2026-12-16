package com.ohotech.backend.config;

import com.ohotech.backend.entity.Category;
import com.ohotech.backend.entity.Product;
import com.ohotech.backend.entity.Role;
import com.ohotech.backend.entity.User;
import com.ohotech.backend.repository.CategoryRepository;
import com.ohotech.backend.repository.ProductRepository;
import com.ohotech.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @org.springframework.beans.factory.annotation.Value("${app.admin.initial-email:${INITIAL_ADMIN_EMAIL:}}")
    private String initialAdminEmail;

    @org.springframework.beans.factory.annotation.Value("${app.admin.initial-password:${INITIAL_ADMIN_PASSWORD:}}")
    private String initialAdminPassword;

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        try {
            // Environment-driven initial administrator bootstrap:
            // CRITICAL SECURITY RULE:
            // 1. NEVER overwrite an existing administrator's password or hash under any circumstances.
            // 2. Only bootstrap a new administrator if an admin does not already exist AND explicit bootstrap credentials are provided via environment variables.
            // 3. NEVER hardcode administrative credentials in source code.
            String adminEmail = (initialAdminEmail != null && !initialAdminEmail.isBlank())
                    ? initialAdminEmail.trim().toLowerCase()
                    : null;

            if (adminEmail != null && initialAdminPassword != null && !initialAdminPassword.isBlank()) {
                if (userRepository.findByEmail(adminEmail).isEmpty()) {
                    User initialAdmin = User.builder()
                            .name("System Administrator")
                            .email(adminEmail)
                            .passwordHash(passwordEncoder.encode(initialAdminPassword.trim()))
                            .role(Role.ROLE_ADMIN)
                            .emailVerified(true)
                            .phoneVerified(true)
                            .enabled(true)
                            .failedLoginAttempts(0)
                            .build();
                    userRepository.save(initialAdmin);
                    log.info("Secure initial administrator [{}] successfully bootstrapped from environment configuration.", adminEmail);
                } else {
                    log.info("Administrator [{}] already exists in database. Existing credentials preserved without modification.", adminEmail);
                }
            } else {
                boolean adminExists = userRepository.findAll().stream().anyMatch(u -> u.getRole() == Role.ROLE_ADMIN);
                if (!adminExists) {
                    log.info("No administrative account detected and no INITIAL_ADMIN_EMAIL/INITIAL_ADMIN_PASSWORD supplied. Skipping admin bootstrap.");
                } else {
                    log.info("Administrative account(s) present in database. Preserving all existing authentication credentials.");
                }
            }

            // Seed verified Demo Customer if not present
            if (userRepository.findByEmail("customer@demo.ohotech.com").isEmpty()) {
                User demoCustomer = User.builder()
                        .name("Demo Customer")
                        .email("customer@demo.ohotech.com")
                        .phone("+919876543210")
                        .passwordHash(passwordEncoder.encode("Demo@12345"))
                        .role(Role.ROLE_CUSTOMER)
                        .emailVerified(true)
                        .phoneVerified(true)
                        .enabled(true)
                        .failedLoginAttempts(0)
                        .build();
                userRepository.save(demoCustomer);
                log.info("Demo customer [customer@demo.ohotech.com] successfully initialized.");
            }
        } catch (Exception e) {
            log.warn("User initialization check completed: {}", e.getMessage());
        }

        ensureTrackoraSeeded();

        if (productRepository.count() > 1) {
            log.info("Database already contains {} products. Skipping bulk 28-product auto-seeding.", productRepository.count());
            return;
        }

        log.info("Seeding initial categories and 28 turnkey software products into database...");

        // 1. Create Categories
        Category edu = getOrCreateCategory("Education", "Software solutions for schools, colleges, and training institutes.");
        Category health = getOrCreateCategory("Healthcare", "Digital health solutions for hospitals, clinics, labs, and pharmacies.");
        Category erp = getOrCreateCategory("ERP & HR", "Enterprise resource planning, CRM, and payroll software.");
        Category retail = getOrCreateCategory("Retail & POS", "Point of Sale, inventory, and multi-store billing systems.");
        Category ecom = getOrCreateCategory("E-Commerce", "Custom online storefronts, marketplaces, and delivery portals.");
        Category serviceCat = getOrCreateCategory("Services & Booking", "Appointment scheduling, real estate, and service CRM.");

        // 2. Seed 28 Turnkey Software Products
        List<Product> seedProducts = Arrays.asList(
            // Education
            createProd("School Management Software", "Complete school administration, attendance, fees, and parent communication portal.", new BigDecimal("35000"), edu, "Software"),
            createProd("College ERP", "End-to-end college management with admissions, exams, and placement modules.", new BigDecimal("65000"), edu, "Software"),
            createProd("University Management System", "Multi-campus university operations, research, and accreditation tracking.", new BigDecimal("99000"), edu, "Software"),
            createProd("Coaching Institute Management", "Batch management, fee tracking, and performance analytics for coaching centres.", new BigDecimal("25000"), edu, "Software"),
            createProd("Learning Management System (LMS)", "Online courses, interactive e-Learning content, assessments, and certifications.", new BigDecimal("45000"), edu, "Software"),

            // Healthcare
            createProd("Hospital Management Software", "OPD/IPD, EMR, billing, pharmacy, and lab integration for hospitals.", new BigDecimal("75000"), health, "Software"),
            createProd("IVF & Fertility Clinic Software", "IVF cycle tracking, embryology lab management, follicle monitoring, and fertility EMR.", new BigDecimal("85000"), health, "Software"),
            createProd("Clinic Management Software", "Appointment scheduling, patient records, and billing for specialty clinics.", new BigDecimal("29000"), health, "Software"),
            createProd("Pathology Lab Management", "Sample collection, test reporting, barcode integration, and patient portal.", new BigDecimal("39000"), health, "Software"),
            createProd("Pharmacy Software", "Batch inventory, expiry alerts, GST billing, and supplier PO management.", new BigDecimal("25000"), health, "Software"),

            // ERP & HR
            createProd("Enterprise HRMS & Payroll", "Attendance, biometric sync, leave workflows, salary slips, and tax compliance.", new BigDecimal("55000"), erp, "Software"),
            createProd("Custom Business CRM", "Lead management, sales pipeline, automated WhatsApp & email triggers.", new BigDecimal("45000"), erp, "Software"),
            createProd("Supply Chain & Logistics ERP", "Fleet tracking, warehouse inventory, dispatch routing, and vendor portals.", new BigDecimal("89000"), erp, "Software"),
            createProd("Microfinance & Loan Management", "Loan origination, EMI schedule tracking, penalty calculation, and collector app.", new BigDecimal("69000"), erp, "Software"),

            // Retail & POS
            createProd("Retail POS & Billing Software", "Fast barcode billing, inventory management, multi-store stock sync, and GST invoices.", new BigDecimal("29000"), retail, "Software"),
            createProd("Supermarket Grocery ERP", "Weight scale integration, offer management, stock auditing, and supplier ledger.", new BigDecimal("49000"), retail, "Software"),
            createProd("Garments & Apparel Billing", "Size/color variant matrix, barcode generation, seasonal discounts, and sales reports.", new BigDecimal("35000"), retail, "Software"),
            createProd("Jewellery Store ERP", "Gold/silver weight calculation, stone billing, making charge matrix, and customer scheme tracking.", new BigDecimal("79000"), retail, "Software"),

            // E-Commerce
            createProd("Multi-Vendor E-Commerce Portal", "Custom marketplace platform, vendor payout engine, product catalog, and payment gateway.", new BigDecimal("75000"), ecom, "Software"),
            createProd("D2C Brand Storefront", "Next.js high-speed storefront, cart optimization, Razorpay/Stripe integration, and order tracking.", new BigDecimal("45000"), ecom, "Software"),
            createProd("Food Delivery & Restaurant App", "Customer ordering app, driver tracking, kitchen display system (KDS), and POS.", new BigDecimal("65000"), ecom, "Software"),
            createProd("On-Demand Service Booking App", "Service professional marketplace, geofenced job allocation, and instant payment settlement.", new BigDecimal("70000"), ecom, "Software"),

            // Services & Booking
            createProd("Real Estate CRM & Booking Engine", "Property listing portal, lead allocation, site visit scheduling, and buyer agreements.", new BigDecimal("59000"), serviceCat, "Software"),
            createProd("Gym & Fitness Club Software", "Member attendance, biometric integration, subscription renewal alerts, and trainer schedule.", new BigDecimal("22000"), serviceCat, "Software"),
            createProd("Dental Clinic Software", "Dental chart recording, appointment calendar, treatment plan billing, and SMS reminders.", new BigDecimal("28000"), serviceCat, "Software"),
            createProd("Hotel & Resort Booking Engine", "Room availability grid, channel manager sync, guest check-in/out, and F&B billing.", new BigDecimal("65000"), serviceCat, "Software"),
            createProd("Car Rental & Fleet Management", "Vehicle availability calendar, GPS integration, security deposit tracking, and agreement printer.", new BigDecimal("52000"), serviceCat, "Software"),
            createProd("Event & Ticket Booking Portal", "Seat layout selection, QR ticket generation, gate scanner app, and organizer payout.", new BigDecimal("48000"), serviceCat, "Software")
        );

        productRepository.saveAll(seedProducts);
        log.info("Successfully seeded {} turnkey software products into database!", seedProducts.size());
    }

    private void ensureTrackoraSeeded() {
        if (productRepository.findBySlug("trackora").isPresent()) {
            return;
        }
        Category enterpriseCat = getOrCreateCategory(
                "Enterprise Software",
                "Workplace activity intelligence, enterprise governance, and operational management platforms."
        );
        Product trackora = Product.builder()
                .name("TRACKORA")
                .slug("trackora")
                .description("Track Smarter. Protect Better. Enterprise workplace activity intelligence & management platform by OHO TECH (Quote-Based 1,000-User Enterprise Package).")
                .price(BigDecimal.ZERO)
                .category(enterpriseCat)
                .serviceType("Enterprise Software")
                .deploymentType("MANAGED_CLOUD")
                .lifecycleStatus("ACTIVE")
                .licenseModel("ENTERPRISE_QUOTE")
                .supportModel("OHO_TECH_IN_HOUSE")
                .integrationStatus("Quote-based enterprise provisioning (owner-approved pricing)")
                .demoUrl("/products/trackora")
                .documentationUrl("/products/trackora/details")
                .featured(true)
                .stock(1000)
                .active(true)
                .imageUrl("/trackora-icon.svg")
                .build();
        productRepository.save(trackora);
        log.info("Idempotently seeded flagship product TRACKORA (slug: trackora).");
    }

    private Category getOrCreateCategory(String name, String description) {
        return categoryRepository.findByName(name).orElseGet(() -> {
            Category cat = Category.builder()
                    .name(name)
                    .description(description)
                    .build();
            return categoryRepository.save(cat);
        });
    }

    private Product createProd(String name, String description, BigDecimal price, Category category, String serviceType) {
        return Product.builder()
                .name(name)
                .description(description)
                .price(price)
                .category(category)
                .serviceType(serviceType)
                .stock(100)
                .active(true)
                .imageUrl("/OHO_TECH_LOGO.png")
                .build();
    }
}
