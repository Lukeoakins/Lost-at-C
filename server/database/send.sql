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
drop table if exists favourites cascade;
drop table if exists favorites cascade;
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

create table places (
  place_id       bigint generated always as identity primary key,
  name           varchar not null,
  description    text,
  place_type     varchar not null,
  address        text not null,
  postcode       varchar,
  latitude       double precision check (latitude  between -90  and 90),
  longitude      double precision check (longitude between -180 and 180),
  telephone      varchar,
  email          varchar,
  website        text,
  operator       text,
  is_always_open boolean not null default false,
  created_at     timestamptz not null default now()
);
create index places_place_type_idx on places (place_type);

create table place_opening_hours (
  opening_hours_id bigint generated always as identity primary key,
  place_id         bigint not null references places (place_id) on delete cascade,
  day_of_week      smallint not null check (day_of_week between 1 and 7),
  opening_time     time not null,
  closing_time     time not null,
  period_number    smallint not null default 1 check (period_number >= 1),
  unique (place_id, day_of_week, period_number),
  check (opening_time <> closing_time)
);

create table activities (
  activity_id   bigint generated always as identity primary key,
  place_id      bigint references places (place_id) on delete cascade,
  name          varchar not null,
  description   text not null,
  activity_type varchar not null,
  price         numeric(10, 2) check (price >= 0),
  currency      char(3) not null default 'GBP',
  booking_url   text,
  age_min       smallint check (age_min >= 0),
  age_max       smallint check (age_max >= 0),
  created_at    timestamptz not null default now(),
  check (age_min is null or age_max is null or age_min <= age_max)
);
create index activities_place_id_idx on activities (place_id);

create table activity_sessions (
  session_id      bigint generated always as identity primary key,
  activity_id     bigint not null references activities (activity_id) on delete cascade,
  start_date      date not null,
  end_date        date,
  start_time      time,
  end_time        time,
  recurrence_rule text,
  capacity        integer check (capacity > 0),
  created_at      timestamptz not null default now(),
  check (end_date is null or end_date >= start_date)
);
create index activity_sessions_activity_id_idx on activity_sessions (activity_id);
create index activity_sessions_start_date_idx  on activity_sessions (start_date);

create table listings (
  listing_id                  bigint generated always as identity primary key,
  place_id                    bigint references places (place_id) on delete cascade,
  activity_id                 bigint references activities (activity_id) on delete cascade,
  has_quiet_environment       boolean not null default false,
  has_low_sensory_environment boolean not null default false,
  has_step_free_access        boolean not null default false,
  has_trained_staff           boolean not null default false,
  has_communication_support   boolean not null default false,
  is_small_group              boolean not null default false,
  created_at                  timestamptz not null default now(),
  check (num_nonnulls(place_id, activity_id) = 1)
);
create unique index listings_place_uidx    on listings (place_id)    where place_id is not null;
create unique index listings_activity_uidx on listings (activity_id) where activity_id is not null;

create table reviews (
  review_id   bigint generated always as identity primary key,
  user_id     bigint not null references users (user_id) on delete cascade,
  place_id    bigint references places (place_id) on delete cascade,
  activity_id bigint references activities (activity_id) on delete cascade,
  rating      smallint not null check (rating between 1 and 5),
  review_text text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  check (num_nonnulls(place_id, activity_id) = 1)
);

create table favourites (
  user_id     bigint not null references users (user_id) on delete cascade,
  activity_id bigint not null references activities (activity_id) on delete cascade,
  primary key (user_id, activity_id)
);

create unique index reviews_user_place_uidx    on reviews (user_id, place_id)    where place_id is not null;
create unique index reviews_user_activity_uidx on reviews (user_id, activity_id) where activity_id is not null;
create index reviews_place_id_idx    on reviews (place_id);
create index reviews_activity_id_idx on reviews (activity_id);

commit;