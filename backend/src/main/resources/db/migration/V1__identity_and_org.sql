create table if not exists departments (
  id uuid primary key,
  organization_id varchar(100) not null,
  name varchar(200) not null,
  active boolean not null default true,
  unique (organization_id, name)
);

create table if not exists account_requests (
  id uuid primary key,
  organization_id varchar(100) not null,
  email varchar(320) not null,
  full_name varchar(200) not null,
  requested_role varchar(40) not null,
  department_id uuid references departments(id),
  status varchar(40) not null,
  approver_id uuid,
  approved_at timestamptz,
  created_at timestamptz not null,
  constraint account_request_role_ck check (requested_role in ('EMPLOYEE','TEAM_LEAD','HR','MANAGER','CEO','SYSTEM_ADMIN'))
);

create index if not exists ix_account_requests_status on account_requests(status);
create index if not exists ix_account_requests_department on account_requests(department_id);
