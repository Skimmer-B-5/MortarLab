create table activity_logs (

    id bigint generated always as identity primary key,

    table_name text not null,

    record_id bigint not null,

    action text not null,

    field_name text,

    old_value text,

    new_value text,

    changed_by text,

    changed_at timestamptz not null default now()

);