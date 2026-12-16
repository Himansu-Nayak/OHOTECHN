# Phase 27.3 — Real Flyway & PostgreSQL 17.8 Verification Report

**PostgreSQL Version:** `psql (PostgreSQL) 17.8`  
**Flyway Integration:** Added `org.springframework.boot:spring-boot-starter-flyway` and `org.flywaydb:flyway-database-postgresql` to `backend/pom.xml`, with `spring.flyway.enabled=${SPRING_FLYWAY_ENABLED:false}` and `spring.flyway.baseline-on-migrate=${SPRING_FLYWAY_BASELINE_ON_MIGRATE:true}` in `application.properties` (and `spring.flyway.enabled=false` in `application-test.properties` for H2 unit tests).  
**Migration File:** `backend/src/main/resources/db/migration/V25__workforce_module.sql`

## Executed Database Tests
1. **Test A & B — Isolated Existing-Schema DB (`ohotech_flyway_test`):**
   - Created isolated database `ohotech_flyway_test` with base `users` table.
   - Started Spring Boot `4.1.0` with `SPRING_FLYWAY_ENABLED=true` and `SPRING_FLYWAY_BASELINE_ON_MIGRATE=true`.
   - Verified `flyway_schema_history`:
     - Rank `1` (`<< Flyway Baseline >>`, `BASELINE`, `success = t`)
     - Rank `2` (`25`, `workforce module`, `SQL`, `V25__workforce_module.sql`, `success = t`)
2. **Test C — Hibernate `ddl-auto=validate` Startup (`task-2905`):**
   - Restarted Spring Boot `4.1.0` against `ohotech_flyway_test` with `SPRING_FLYWAY_ENABLED=true` and `SPRING_JPA_HIBERNATE_DDL_AUTO=validate`.
   - Result: `Initialized JPA EntityManagerFactory for persistence unit 'default'` with **zero schema validation errors or checksum mismatches**.
