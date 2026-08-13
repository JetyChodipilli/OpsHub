# Source baseline

This project is generated from the Brainserve OpsHub v3 product and architecture documents supplied in the conversation.

Authoritative requirements include:
- Core MVP: identity/RBAC, organization, attendance, workboard, secure documents/submissions/review, notifications, dashboards/search, audit, backup/restore and observability.
- Authorization: capability + resource scope on every backend operation.
- Attendance: server/database time and at most one active session.
- Documents: configurable allow-list, MIME/signature validation, checksum, quarantine/scanning and immutable versions.
- Architecture: modular monolith, ports/adapters, PostgreSQL source of truth, object storage, transactional outbox/inbox and optional Redis/Kafka according to justified use.
- Separate work/review/blocker/delivery/release/deployment/file/incident state machines.

See the supplied v3 requirements and architecture documents for complete acceptance criteria.
