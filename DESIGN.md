# Brainserve OpsHub — DESIGN.md

## Design intent

OpsHub is an enterprise workforce, delivery and operations platform. Its interface must feel calm, precise, trustworthy and operationally clear. It must not resemble a generic task board or an employee-surveillance product.

## Influences

Use famous product design systems as *inspiration*, never as brand copies:

- Linear: information hierarchy, density, keyboard-first workflows
- Vercel: precision, restrained monochrome surfaces and typography
- Sentry: operational dashboards, status clarity and observability density
- Notion: document readability and contextual navigation
- Stripe: forms, validation, checkout-grade interaction clarity
- IBM Carbon: enterprise tables, accessibility and governance

## OpsHub visual language

- Primary surfaces: neutral/slate with subtle translucency.
- Glass surfaces: only for shell, contextual panels and modal/sheet layers.
- Skeuomorphic depth: subtle 1–2 level elevation on actionable controls; never ornamental.
- Borders: semantic and restrained.
- Radius: 10–16px for containers; smaller controls.
- Spacing: 4px base rhythm, 8px preferred.
- Typography: Inter/system sans; strong numeric tabular figures for metrics.
- Status is always semantic and never represented by color alone.
- Motion: 120–220ms, ease-out; respect reduced-motion.
- Focus rings must be visible.
- Minimum interactive target: 40px.

## Layout

Desktop:
- 240px navigation rail/sidebar.
- Fluid content with max readable width.
- Sticky page header for high-density modules.

Tablet:
- Collapsible navigation.
- Two-column cards where useful.

Mobile:
- Bottom/context navigation where appropriate.
- Sheets instead of oversized dialogs.
- Work board converts to grouped list.
- Tables become stacked records.

## Components

Prefer shadcn/ui primitives:
Button, Input, Label, Select, Dialog, Sheet, Tabs, Table, Badge, DropdownMenu,
Command, Tooltip, Popover, Calendar, Skeleton, Alert, Toast.

Build OpsHub components on top:
PageHeader, MetricCard, StatusBadge, WorkCard, WorkBoard, ApprovalQueue,
PeopleTable, RoleMatrix, AttendancePanel, DocumentCard, ActivityTimeline,
EvidenceCard, EmptyState, ErrorState.

## UX rules

1. Backend authorization is authoritative; UI visibility is convenience only.
2. Never combine work state, blocker state, delivery stage or review decision.
3. Forms must state who receives the request and what happens next.
4. Destructive actions require confirmation.
5. Every async mutation shows pending/success/failure state.
6. Empty states explain how to create the first item.
7. Errors are actionable and do not expose secrets or internal stack traces.
8. Use drawers/sheets for contextual editing; use pages for major workflows.
