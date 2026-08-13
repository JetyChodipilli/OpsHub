create table if not exists attendance_sessions (
  id uuid primary key,
  organization_id varchar(100) not null,
  employee_id uuid not null,
  department_id uuid not null references departments(id),
  checked_in_at timestamptz not null,
  checked_out_at timestamptz,
  check_in_source varchar(40) not null default 'WEB',
  constraint attendance_time_ck check (checked_out_at is null or checked_out_at >= checked_in_at)
);

create unique index if not exists ux_attendance_one_open
on attendance_sessions(employee_id) where checked_out_at is null;

create table if not exists work_items (
  id uuid primary key,
  organization_id varchar(100) not null,
  department_id uuid references departments(id),
  title varchar(300) not null,
  work_state varchar(40) not null,
  blocker_state varchar(30) not null default 'UNBLOCKED',
  assignee_id uuid,
  reviewer_id uuid,
  due_at timestamptz,
  version bigint not null default 0,
  created_at timestamptz not null
);

create table if not exists documents (
  id uuid primary key,
  organization_id varchar(100) not null,
  owner_department_id uuid references departments(id),
  project_id uuid,
  title varchar(300) not null,
  created_at timestamptz not null
);

create table if not exists document_versions (
  id uuid primary key,
  document_id uuid not null references documents(id),
  version_no integer not null,
  object_key varchar(1000) not null,
  checksum varchar(128) not null,
  mime_type varchar(200) not null,
  processing_state varchar(40) not null,
  created_at timestamptz not null,
  unique(document_id, version_no)
);

create table if not exists outbox_events (
  id uuid primary key,
  organization_id varchar(100) not null,
  event_type varchar(200) not null,
  aggregate_type varchar(100) not null,
  aggregate_id uuid not null,
  event_version bigint not null,
  payload jsonb not null,
  occurred_at timestamptz not null,
  published_at timestamptz
);
