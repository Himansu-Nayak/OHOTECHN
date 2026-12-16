-- Phase 25: Additive Flyway-ready PostgreSQL migration for OHO TECH Office Workforce Module
-- Target: PostgreSQL 17 (compatible with existing users table)

CREATE TABLE IF NOT EXISTS workforce_teams (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL UNIQUE,
    slug VARCHAR(120) NOT NULL UNIQUE,
    description TEXT,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    manager_user_id BIGINT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS employee_profiles (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE REFERENCES users(id),
    employee_code VARCHAR(50) NOT NULL UNIQUE,
    team_id BIGINT REFERENCES workforce_teams(id),
    designation VARCHAR(120),
    reporting_manager_id BIGINT,
    joining_date DATE,
    profile_photo_url VARCHAR(500),
    status VARCHAR(40) NOT NULL,
    invitation_token_hash VARCHAR(128),
    invitation_expires_at TIMESTAMPTZ,
    invitation_delivery_status VARCHAR(60),
    created_by_user_id BIGINT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS attendance_sessions (
    id BIGSERIAL PRIMARY KEY,
    employee_profile_id BIGINT NOT NULL REFERENCES employee_profiles(id),
    user_id BIGINT NOT NULL REFERENCES users(id),
    session_id VARCHAR(100) NOT NULL UNIQUE,
    login_at TIMESTAMPTZ NOT NULL,
    logout_at TIMESTAMPTZ,
    status VARCHAR(30) NOT NULL,
    logout_reason VARCHAR(40),
    user_agent VARCHAR(500),
    login_location_status VARCHAR(30) NOT NULL DEFAULT 'NOT_REQUESTED',
    login_latitude DOUBLE PRECISION,
    login_longitude DOUBLE PRECISION,
    login_accuracy_meters DOUBLE PRECISION,
    login_location_captured_at TIMESTAMPTZ,
    logout_location_status VARCHAR(30) NOT NULL DEFAULT 'NOT_REQUESTED',
    logout_latitude DOUBLE PRECISION,
    logout_longitude DOUBLE PRECISION,
    logout_accuracy_meters DOUBLE PRECISION,
    logout_location_captured_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_att_user_login ON attendance_sessions(user_id, login_at);
CREATE INDEX IF NOT EXISTS idx_att_status ON attendance_sessions(status);

CREATE TABLE IF NOT EXISTS attendance_correction_requests (
    id BIGSERIAL PRIMARY KEY,
    attendance_session_id BIGINT NOT NULL REFERENCES attendance_sessions(id),
    employee_user_id BIGINT NOT NULL REFERENCES users(id),
    requested_logout_at TIMESTAMPTZ NOT NULL,
    reason TEXT NOT NULL,
    status VARCHAR(30) NOT NULL,
    reviewed_by_user_id BIGINT,
    review_comment TEXT,
    reviewed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS work_tasks (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    team_id BIGINT REFERENCES workforce_teams(id),
    assigned_to_user_id BIGINT REFERENCES users(id),
    assigned_by_user_id BIGINT NOT NULL REFERENCES users(id),
    priority VARCHAR(20) NOT NULL,
    status VARCHAR(30) NOT NULL,
    due_at TIMESTAMPTZ,
    acknowledged_at TIMESTAMPTZ,
    started_at TIMESTAMPTZ,
    submitted_at TIMESTAMPTZ,
    approved_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    approved_by_user_id BIGINT,
    checklist_json TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_work_tasks_assigned_to ON work_tasks(assigned_to_user_id);
CREATE INDEX IF NOT EXISTS idx_work_tasks_team ON work_tasks(team_id);
CREATE INDEX IF NOT EXISTS idx_work_tasks_status ON work_tasks(status);

CREATE TABLE IF NOT EXISTS work_task_submissions (
    id BIGSERIAL PRIMARY KEY,
    task_id BIGINT NOT NULL REFERENCES work_tasks(id),
    submitted_by_user_id BIGINT NOT NULL REFERENCES users(id),
    summary TEXT NOT NULL,
    deliverable_url VARCHAR(500),
    evidence_notes TEXT,
    status VARCHAR(30) NOT NULL,
    reviewed_by_user_id BIGINT,
    review_comment TEXT,
    reviewed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_task_submissions_task ON work_task_submissions(task_id);
CREATE INDEX IF NOT EXISTS idx_task_submissions_user ON work_task_submissions(submitted_by_user_id);

CREATE TABLE IF NOT EXISTS employee_notes (
    id BIGSERIAL PRIMARY KEY,
    author_user_id BIGINT NOT NULL REFERENCES users(id),
    employee_user_id BIGINT,
    task_id BIGINT REFERENCES work_tasks(id),
    scope VARCHAR(30) NOT NULL,
    title VARCHAR(200),
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_employee_notes_author ON employee_notes(author_user_id);
CREATE INDEX IF NOT EXISTS idx_employee_notes_employee ON employee_notes(employee_user_id);
CREATE INDEX IF NOT EXISTS idx_employee_notes_task ON employee_notes(task_id);
CREATE INDEX IF NOT EXISTS idx_employee_notes_scope ON employee_notes(scope);

CREATE TABLE IF NOT EXISTS daily_work_updates (
    id BIGSERIAL PRIMARY KEY,
    employee_user_id BIGINT NOT NULL REFERENCES users(id),
    team_id BIGINT REFERENCES workforce_teams(id),
    report_date DATE NOT NULL,
    accomplishments TEXT NOT NULL,
    blockers TEXT,
    next_plan TEXT,
    hours_worked DOUBLE PRECISION,
    admin_review_comment TEXT,
    reviewed_by_user_id BIGINT,
    reviewed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_daily_work_employee_date ON daily_work_updates(employee_user_id, report_date);
CREATE INDEX IF NOT EXISTS idx_daily_work_team ON daily_work_updates(team_id);

CREATE TABLE IF NOT EXISTS offer_letters (
    id BIGSERIAL PRIMARY KEY,
    offer_code VARCHAR(60) NOT NULL UNIQUE,
    employee_profile_id BIGINT NOT NULL REFERENCES employee_profiles(id),
    employee_user_id BIGINT NOT NULL REFERENCES users(id),
    candidate_name VARCHAR(160) NOT NULL,
    candidate_email VARCHAR(160) NOT NULL,
    role_title VARCHAR(160) NOT NULL,
    team_name VARCHAR(120) NOT NULL,
    employment_type VARCHAR(80) NOT NULL,
    joining_date DATE NOT NULL,
    compensation_summary TEXT NOT NULL,
    work_location VARCHAR(200) NOT NULL,
    probation_terms TEXT,
    additional_terms TEXT,
    signatory_name VARCHAR(160) NOT NULL,
    signatory_title VARCHAR(160) NOT NULL,
    status VARCHAR(30) NOT NULL,
    created_by_user_id BIGINT NOT NULL,
    approved_by_user_id BIGINT,
    approved_at TIMESTAMPTZ,
    issued_at TIMESTAMPTZ,
    expires_at TIMESTAMPTZ,
    responded_at TIMESTAMPTZ,
    response_note TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_offer_letters_employee ON offer_letters(employee_user_id);
CREATE INDEX IF NOT EXISTS idx_offer_letters_status ON offer_letters(status);
