create table if not exists monitors (
  id serial primary key,
  name text not null,
  url text not null unique, -- обязателен и не повторяется
  is_active boolean not null default true, -- новый монитор сразу включён
  created_at timestamptz not null default now()
);

create table if not exists checks (
  id bigserial primary key,
  monitor_id int not null
    references monitors(id)
    on delete cascade, -- удалили монитор, удалились и его проверки
  is_up boolean not null,
  status_code int,
  response_ms int,
  checked_at timestamptz not null default now()
);

create index if not exists checks_monitor_time_idx
  on checks (monitor_id, checked_at desc); -- ищем последние проверки одного монитора
