do $$
declare t record;
begin
  for t in select tablename from pg_tables where schemaname = 'public' loop
    execute format('alter table public.%I enable row level security', t.tablename);
  end loop;
end $$;

begin;

-- 1. PLACES
insert into places (name, description, place_type, address, postcode, telephone, website, is_always_open) values
  ('Young V&A', 'A museum with exhibitions for children and young people', 'museum',
   'Cambridge Heath Rd, Bethnal Green, London', 'E2 9PA', '020 8983 5200', 'https://www.vam.ac.uk/young/', false),
  ('Natural History Museum', 'Museum of natural history', 'museum',
   'Cromwell Rd, South Kensington, London', 'SW7 5BD', '020 7942 5000', 'https://www.nhm.ac.uk/', false),
  ('Battersea Park Children''s Zoo', 'A children''s zoo', 'zoo',
   'Battersea Park, London', 'SW11 4NJ', '020 7924 5826', 'https://www.batterseaparkzoo.co.uk/', false),
  ('Science Museum', 'Science Museum with a kids section', 'museum',
   'Exhibition Rd, South Kensington, London', 'SW7 2DD', '0330 058 0058', 'https://www.sciencemuseum.org.uk/', false),
  ('Lady Allen Adventure Playground', 'A playground specifically for SEND children', 'playground',
   'Chivalry Rd, London', 'SW11 1HT', '020 7228 0278', 'https://www.kids.org.uk/services/lady-allen-adventure-playground/', false),
  ('Regent''s Park', 'Royal park in central London', 'park',
   'Marylebone Road, Marylebone, London', 'NW1 5LA', '01872 263692', 'https://www.treasuretrails.co.uk/products/things-to-do-regents-park-london', false),
  ('Sunny Art Centre', 'Art school offering classes for children', 'arts_centre',
   'Kemble St, London', 'WC2B 4AW', '020 8616 5990', 'https://www.sunnyartcentre.co.uk/', false),
  ('Pimlico Library', 'Public library', 'library',
   'Lupus St, Pimlico, London', 'SW1V 3AT', '020 7641 6200', 'https://www.westminster.gov.uk/library-opening-hours-and-contact-details', false),
  ('Mayfair Library', 'Public library', 'library',
   '25 South Audley St, London', 'W1K 2PB', '020 7641 6200', 'https://www.westminster.gov.uk/library-opening-hours-and-contact-details', false),
  ('Paddington Children''s Library', 'Children''s library', 'library',
   'Paddington, London', 'W2 5EA', '020 7641 6200', 'https://www.westminster.gov.uk/library-opening-hours-and-contact-details', false);

-- 2. OPENING HOURS (open all 7 days)
insert into place_opening_hours (place_id, day_of_week, opening_time, closing_time)
select p.place_id, d, h.open_t::time, h.close_t::time
from (values
  ('Young V&A', '10:00', '17:45'),
  ('Natural History Museum', '10:00', '17:30'),
  ('Battersea Park Children''s Zoo', '10:00', '16:30'),
  ('Science Museum', '09:00', '17:00'),
  ('Lady Allen Adventure Playground', '15:00', '17:30')
) as h(name, open_t, close_t)
join places p on p.name = h.name
cross join generate_series(1, 7) as d;

-- 3. ACTIVITIES
insert into activities (place_id, name, description, activity_type, address, price, booking_url, age_min, age_max) values
  ((select place_id from places where name = 'Sunny Art Centre'),
   'Kids Drawing and Painting Weekend Class', 'An arts and crafts teaching session',
   'art_class', 'Kemble St, London', 71.13,
   'https://www.sunnyartcentre.co.uk/courses/children-and-kids-art-classes/', 7, 17),
  ((select place_id from places where name = 'Regent''s Park'),
   'Regent''s Park Treasure Trail', 'Follow a treasure map and find clues in Regent''s Park',
   'trail', 'Marylebone Road, Marylebone, London', 10.99,
   'https://www.treasuretrails.co.uk/products/things-to-do-regents-park-london', 6, null),
  ((select place_id from places where name = 'Pimlico Library'),
   'Sensory Stay and Play at Pimlico Library', 'Soothing and nurturing sessions that allow children to engage with other SEND children in a calming environment',
   'sensory_session', 'Lupus St, Pimlico, London', 0,
   'https://www.westminster.gov.uk/event/sensory-stay-and-play-pimlico-library', 0, 11),
  ((select place_id from places where name = 'Mayfair Library'),
   'Sensory Stay and Play at Mayfair Library', 'Soothing and nurturing sessions that allow children to engage with other SEND children in a calming environment',
   'sensory_session', '25 South Audley St, London', 0,
   'https://www.westminster.gov.uk/event/sensory-stay-and-play-mayfair-library', 0, 4),
  ((select place_id from places where name = 'Paddington Children''s Library'),
   'Colouring, Craft and Story Time', 'Volunteer-led session for colouring, crafts, and a story to enjoy together',
   'craft_session', 'Paddington, London', 0,
   null, 0, 5);

-- 4. ACTIVITY SESSIONS (start_date is a placeholder)
insert into activity_sessions (activity_id, start_date, start_time, end_time, recurrence_rule)
select a.activity_id, '2026-12-01'::date, s.start_t::time, s.end_t::time, s.rrule
from (values
  ('Kids Drawing and Painting Weekend Class', '09:00', '13:30', 'FREQ=WEEKLY;BYDAY=SU'),
  ('Regent''s Park Treasure Trail', '08:00', '18:00', 'FREQ=DAILY'),
  ('Sensory Stay and Play at Pimlico Library', '10:30', '11:30', 'FREQ=WEEKLY;BYDAY=TH'),
  ('Sensory Stay and Play at Mayfair Library', '11:15', '12:15', 'FREQ=WEEKLY;BYDAY=WE'),
  ('Colouring, Craft and Story Time', '14:00', '15:00', 'FREQ=WEEKLY;BYDAY=SA')
) as s(name, start_t, end_t, rrule)
join activities a on a.name = s.name;

-- 5. LISTINGS (your six SEND scores)
-- order: quiet, low_sensory, step_free, trained_staff, communication, small_group
insert into listings (place_id, has_quiet_environment, has_low_sensory_environment, has_step_free_access, has_trained_staff, has_communication_support, is_small_group)
select p.place_id, v.q, v.s, v.a, v.t, v.c, v.g
from (values
  ('Young V&A',                       true,  false, true, false, true, false),
  ('Natural History Museum',          false, false, true, true,  true, false),
  ('Battersea Park Children''s Zoo',  false, false, true, false, true, true),
  ('Science Museum',                  false, false, true, true,  true, true),
  ('Lady Allen Adventure Playground', true,  true,  true, true,  true, true)
) as v(name, q, s, a, t, c, g)
join places p on p.name = v.name;

insert into listings (activity_id, has_quiet_environment, has_low_sensory_environment, has_step_free_access, has_trained_staff, has_communication_support, is_small_group)
select a.activity_id, v.q, v.s, v.a, v.t, v.c, v.g
from (values
  ('Kids Drawing and Painting Weekend Class',  false, true,  true, false, true,  true),
  ('Regent''s Park Treasure Trail',            false, false, true, false, false, false),
  ('Sensory Stay and Play at Pimlico Library', true,  true,  true, true,  true,  true),
  ('Sensory Stay and Play at Mayfair Library', true,  true,  true, true,  true,  true),
  ('Colouring, Craft and Story Time',          true,  true,  true, true,  true,  true)
) as v(name, q, s, a, t, c, g)
join activities a on a.name = v.name;

commit;