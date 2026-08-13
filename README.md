# Brainserve OpsHub v3

GitHub-ready reference implementation scaffold for the Brainserve OpsHub Workforce, Delivery & Operations Platform.

## Architecture

- Frontend: Next.js + React + TypeScript + Tailwind + shadcn-style primitives
- Backend: Spring Boot modular monolith with ports/adapters boundaries
- Database: PostgreSQL
- Files: private S3-compatible object storage
- Async: transactional outbox/inbox + Kafka adapter
- Redis: optional cache/rate-limit/ephemeral coordination
- Security: capability + resource-scope authorization
- UI: OpsHub DESIGN.md design contract

The supplied Brainserve OpsHub v3 documents are the authoritative product baseline. The requirements specify identity/RBAC, attendance, workboard, secure documents/review, notifications, dashboards/search, audit and system health as Core MVP capabilities. They also require separate state machines, idempotency, pagination, rate limiting, caching rules, and production observability.

## Important

This package is a clean GitHub-ready implementation baseline generated from the supplied architecture/product documents. It is not a byte-for-byte export of the previously deployed cloud source because that source archive was not attached to the conversation.

Do not commit production secrets. Copy `.env.example` to environment-specific secret storage.

## Run

Frontend:
    cd frontend
    npm install
    npm run dev

Backend:
    cd backend
    ./mvnw spring-boot:run

Database:
    docker compose up -d postgres redis kafka
    cd backend
    ./mvnw flyway:migrate

## Bootstrap

Bootstrap System Admin and CEO accounts must be provisioned through a deployment secret/seed process. Never place real credentials in source control.
