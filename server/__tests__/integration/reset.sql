begin;

drop table if exists listings               cascade;
drop table if exists reviews                cascade;
drop table if exists activity_sessions      cascade;
drop table if exists activities             cascade;
drop table if exists place_opening_hours    cascade;
drop table if exists business_opening_hours cascade;
drop table if exists places                 cascade;
drop table if exists businesses             cascade;
drop table if exists child_preferences      cascade;
drop table if exists user_preferences       cascade;
drop table if exists children               cascade;
drop table if exists users                  cascade;

create table users (
  user_id       bigint generated always as identity primary key,
  username      varchar not null unique,
  password_hash varchar not null,
  date_of_birth date,
  created_at    timestamptz not null default now()
);

create table user_preferences (
  user_id                       bigint primary key references users (user_id) on delete cascade,
  needs_quiet_environment       boolean,
  needs_low_sensory_environment boolean,
  needs_step_free_access        boolean,
  needs_trained_staff           boolean,
  needs_communication_support   boolean,
  prefers_small_group           boolean
);

create table children (
  child_id               bigint generated always as identity primary key,
  user_id                bigint not null references users (user_id) on delete cascade,
  first_name             varchar,
  date_of_birth          date,
  additional_information text,
  created_at             timestamptz not null default now()
);
create index children_user_id_idx on children (user_id);

create table child_preferences (
  child_id                      bigint primary key references children (child_id) on delete cascade,
  needs_quiet_environment       boolean,
  needs_low_sensory_environment boolean,
  needs_step_free_access        boolean,
  needs_trained_staff           boolean,
  needs_communication_support   boolean,
  prefers_small_group           boolean
);

insert into users (username, password_hash)
values
  ('testparent', '$2b$10$replace_with_a_real_bcrypt_hash'),
  ('user4', 'pass4');

commit;