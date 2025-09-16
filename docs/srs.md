# Software Requirements Specification (SRS)

## 1. Introduction

-   Purpose: Define functional and non-functional requirements for migrating Laravel + MySQL exam system to Express.js + MongoDB.
-   Scope: Student exam-taking, question bank, model tests, packages/subscriptions, PDFs, admin management, payments.
-   Stakeholders: Admins, Students, Engineering team.

## 2. System Overview

-   Core features:
    -   Authentication (admin, student)
    -   Question bank with taxonomy
    -   Exams and submissions
    -   Model tests
    -   Packages, subscriptions, PDFs
    -   Payments (manual verification)
    -   Media uploads
    -   RBAC for admin

## 3. Users & Roles

-   Student: register/login, view content, take exams, upload files, pay, manage profile.
-   Admin: manage students, questions, taxonomy, model tests, exams, packages, PDFs, tags, payments, subscriptions; maintenance.

## 4. Functional Requirements

-   Authentication: student and admin login/registration, logout, password reset, email verification, profiles.
-   Questions: CRUD, per-type details (MCQ/creative/normal), classification attach/detach, status, search/filter.
-   Exams: create (ad hoc/from model tests), timing, negative marking, optional flags, start/finish, timeout, review.
-   Model Tests: CRUD, status, attach/detach questions/exams, taxonomy grouping.
-   Packages/PDFs/Subscriptions: CRUD, attach/detach PDFs, manage activation/expiry.
-   Payments: record transactions, verify, coupons, exam quota subscriptions and verification.
-   Media: gallery uploads, student answer files.
-   Results: student results and merit/all-students views.

## 5. Non-Functional Requirements

-   Security: JWT, hashed passwords, validation, RBAC, rate limiting.
-   Performance: pagination; indexes; P95 < 300ms common reads.
-   Scalability: stateless API; optional background jobs.
-   Reliability: soft deletes where needed; idempotency where applicable.
-   Observability: structured logs; basic metrics.
-   Compatibility: maintain response envelope `{ status, message, data, status_code }`.

## 6. Data Model (High Level)

-   Collections: admins, students, roles/permissions (optional), packages, tags, pdfs, subscriptions, pdf_subscriptions, questions, model_tests, examinations, answers, student_payments, exam_quota_subscriptions, galleries, taxonomy (sections, exam_types, exam_sub_types, groups, levels, subjects, lessons, topics, sub_topics), years.

## 7. API Design

-   Express routers per domain: auth, students, admins, questions, taxonomy, model-tests, examinations, packages, subscriptions, payments, pdfs, gallery, uploads.

## 8. Constraints & Assumptions

-   Payment verification remains manual.
-   Email/SMS via SMTP-capable service later if needed.
-   Pivots become arrays in MongoDB.

## 9. Acceptance Criteria

-   Feature parity with Laravel version; JWT security; Mongo indexes; paginated lists; major endpoints tested.

## 10. Migration Plan (High Level)

-   Phase 1: Schemas/seeders; core auth; read-only endpoints.
-   Phase 2: CRUD; exams; model tests; payments; media.
-   Phase 3: RBAC hardening; performance; parity audit; cutover.
