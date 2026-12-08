
DO $$
DECLARE t RECORD;
BEGIN
    FOR t IN
        SELECT tablename
        FROM pg_tables
        WHERE schemaname = 'public'
    LOOP
        EXECUTE format(
            'ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY',
            t.tablename
        );
    END LOOP;
END $$;

BEGIN;

-- 0. SAMPLE USER AND PREFERENCES
WITH new_user AS (
    INSERT INTO users (
        username,
        password_hash,
        date_of_birth
    )
    VALUES (
        'parent_test',
        '$2b$10$abcdefghijklmnopqrstuuABCDEFGHIJKLMNOPQRSTUVWXYZ123456',
        '1995-06-15'
    )
    RETURNING user_id
)
INSERT INTO user_preferences (
    user_id,
    needs_quiet_environment,
    needs_low_sensory_environment,
    needs_step_free_access,
    needs_trained_staff,
    needs_communication_support,
    prefers_small_group
)
SELECT
    user_id,
    true,
    true,
    true,
    false,
    true,
    true
FROM new_user;


-- 1. PLACES
-- 1. PLACES
INSERT INTO places (
    name, description, place_type, address, postcode,
    latitude, longitude,
    telephone, website, is_always_open
)
VALUES
(
    'Young V&A',
    'A museum with exhibitions for children and young people',
    'museum',
    'Cambridge Heath Rd, Bethnal Green, London',
    'E2 9PA',
    51.5329, -0.0555,
    '020 8983 5200',
    'https://www.vam.ac.uk/young/',
    false
),
(
    'Natural History Museum',
    'Museum of natural history',
    'museum',
    'Cromwell Rd, South Kensington, London',
    'SW7 5BD',
    51.4967, -0.1764,
    '020 7942 5000',
    'https://www.nhm.ac.uk/',
    false
),
(
    'Battersea Park Children''s Zoo',
    'A children''s zoo',
    'zoo',
    'Battersea Park, London',
    'SW11 4NJ',
    51.4800, -0.1590,
    '020 7924 5826',
    'https://www.batterseaparkzoo.co.uk/',
    false
),
(
    'Science Museum',
    'Science Museum with a kids section',
    'museum',
    'Exhibition Rd, South Kensington, London',
    'SW7 2DD',
    51.4978, -0.1745,
    '0330 058 0058',
    'https://www.sciencemuseum.org.uk/',
    false
),
(
    'Lady Allen Adventure Playground',
    'A playground specifically for SEND children',
    'playground',
    'Chivalry Rd, London',
    'SW11 1HT',
    51.4655, -0.1655,
    '020 7228 0278',
    'https://www.kids.org.uk/services/lady-allen-adventure-playground/',
    false
),
(
    'Regent''s Park',
    'Royal park in central London',
    'park',
    'Marylebone Road, Marylebone, London',
    'NW1 5LA',
    51.5313, -0.1570,
    '01872 263692',
    'https://www.treasuretrails.co.uk/products/things-to-do-regents-park-london',
    false
),
(
    'Sunny Art Centre',
    'Art school offering classes for children',
    'arts_centre',
    'Kemble St, London',
    'WC2B 4AW',
    51.5149, -0.1215,
    '020 8616 5990',
    'https://www.sunnyartcentre.co.uk/',
    false
),
(
    'Pimlico Library',
    'Public library',
    'library',
    'Lupus St, Pimlico, London',
    'SW1V 3AT',
    51.4900, -0.1390,
    '020 7641 6200',
    'https://www.westminster.gov.uk/library-opening-hours-and-contact-details',
    false
),
(
    'Mayfair Library',
    'Public library',
    'library',
    '25 South Audley St, London',
    'W1K 2PB',
    51.5100, -0.1535,
    '020 7641 6200',
    'https://www.westminster.gov.uk/library-opening-hours-and-contact-details',
    false
),
(
    'Paddington Children''s Library',
    'Children''s library',
    'library',
    'Paddington, London',
    'W2 5EA',
    51.5208, -0.1750,
    '020 7641 6200',
    'https://www.westminster.gov.uk/library-opening-hours-and-contact-details',
    false
);


-- 2. OPENING HOURS
-- Open all 7 days for these five locations
INSERT INTO place_opening_hours (
    place_id, day_of_week, opening_time, closing_time
)
SELECT
    p.place_id,
    d,
    h.open_t::time,
    h.close_t::time
FROM (
    VALUES
        ('Young V&A', '10:00', '17:45'),
        ('Natural History Museum', '10:00', '17:30'),
        ('Battersea Park Children''s Zoo', '10:00', '16:30'),
        ('Science Museum', '09:00', '17:00'),
        ('Lady Allen Adventure Playground', '15:00', '17:30')
) AS h(name, open_t, close_t)
JOIN places p ON p.name = h.name
CROSS JOIN generate_series(1, 7) AS d;


-- 3. ACTIVITIES
-- Address is retrieved through the linked places table using place_id
INSERT INTO activities (
    place_id,
    name,
    description,
    activity_type,
    price,
    booking_url,
    age_min,
    age_max
)
VALUES
(
    (SELECT place_id FROM places WHERE name = 'Sunny Art Centre'),
    'Kids Drawing and Painting Weekend Class',
    'An arts and crafts teaching session',
    'art_class',
    71.13,
    'https://www.sunnyartcentre.co.uk/courses/children-and-kids-art-classes/',
    7,
    17
),
(
    (SELECT place_id FROM places WHERE name = 'Regent''s Park'),
    'Regent''s Park Treasure Trail',
    'Follow a treasure map and find clues in Regent''s Park',
    'trail',
    10.99,
    'https://www.treasuretrails.co.uk/products/things-to-do-regents-park-london',
    6,
    NULL
),
(
    (SELECT place_id FROM places WHERE name = 'Pimlico Library'),
    'Sensory Stay and Play at Pimlico Library',
    'Soothing and nurturing sessions that allow children to engage with other SEND children in a calming environment',
    'sensory_session',
    0,
    'https://www.westminster.gov.uk/event/sensory-stay-and-play-pimlico-library',
    0,
    11
),
(
    (SELECT place_id FROM places WHERE name = 'Mayfair Library'),
    'Sensory Stay and Play at Mayfair Library',
    'Soothing and nurturing sessions that allow children to engage with other SEND children in a calming environment',
    'sensory_session',
    0,
    'https://www.westminster.gov.uk/event/sensory-stay-and-play-mayfair-library',
    0,
    4
),
(
    (SELECT place_id FROM places WHERE name = 'Paddington Children''s Library'),
    'Colouring, Craft and Story Time',
    'Volunteer-led session for colouring, crafts, and a story to enjoy together',
    'craft_session',
    0,
    NULL,
    0,
    5
);


-- 4. ACTIVITY SESSIONS
-- Start date is a placeholder
INSERT INTO activity_sessions (
    activity_id,
    start_date,
    start_time,
    end_time,
    recurrence_rule
)
SELECT
    a.activity_id,
    '2026-12-01'::date,
    s.start_t::time,
    s.end_t::time,
    s.rrule
FROM (
    VALUES
        ('Kids Drawing and Painting Weekend Class', '09:00', '13:30', 'FREQ=WEEKLY;BYDAY=SU'),
        ('Regent''s Park Treasure Trail', '08:00', '18:00', 'FREQ=DAILY'),
        ('Sensory Stay and Play at Pimlico Library', '10:30', '11:30', 'FREQ=WEEKLY;BYDAY=TH'),
        ('Sensory Stay and Play at Mayfair Library', '11:15', '12:15', 'FREQ=WEEKLY;BYDAY=WE'),
        ('Colouring, Craft and Story Time', '14:00', '15:00', 'FREQ=WEEKLY;BYDAY=SA')
) AS s(name, start_t, end_t, rrule)
JOIN activities a ON a.name = s.name;


-- 5. LISTINGS FOR PLACES
-- Order: quiet, low_sensory, step_free, trained_staff, communication, small_group
-- Demo rows below for the remaining venues mirror their sample activity flags.
-- They are test values, not verified venue accessibility information.
INSERT INTO listings (
    place_id,
    has_quiet_environment,
    has_low_sensory_environment,
    has_step_free_access,
    has_trained_staff,
    has_communication_support,
    is_small_group
)
SELECT
    p.place_id,
    v.q,
    v.s,
    v.a,
    v.t,
    v.c,
    v.g
FROM (
    VALUES
        ('Young V&A', true, false, true, false, true, false),
        ('Natural History Museum', false, false, true, true, true, false),
        ('Battersea Park Children''s Zoo', false, false, true, false, true, true),
        ('Science Museum', false, false, true, true, true, true),
        ('Lady Allen Adventure Playground', true, true, true, true, true, true),
        ('Regent''s Park', false, false, true, false, false, false),
        ('Sunny Art Centre', false, true, true, false, true, true),
        ('Pimlico Library', true, true, true, true, true, true),
        ('Mayfair Library', true, true, true, true, true, true),
        ('Paddington Children''s Library', true, true, true, true, true, true)
) AS v(name, q, s, a, t, c, g)
JOIN places p ON p.name = v.name;


-- 6. LISTINGS FOR ACTIVITIES
INSERT INTO listings (
    activity_id,
    has_quiet_environment,
    has_low_sensory_environment,
    has_step_free_access,
    has_trained_staff,
    has_communication_support,
    is_small_group
)
SELECT
    a.activity_id,
    v.q,
    v.s,
    v.a,
    v.t,
    v.c,
    v.g
FROM (
    VALUES
        ('Kids Drawing and Painting Weekend Class', false, true, true, false, true, true),
        ('Regent''s Park Treasure Trail', false, false, true, false, false, false),
        ('Sensory Stay and Play at Pimlico Library', true, true, true, true, true, true),
        ('Sensory Stay and Play at Mayfair Library', true, true, true, true, true, true),
        ('Colouring, Craft and Story Time', true, true, true, true, true, true)
) AS v(name, q, s, a, t, c, g)
JOIN activities a ON a.name = v.name;

INSERT INTO favourites (user_id, activity_id)
VALUES
    (1, 2),
    (1, 3),
    (1, 4);
    
COMMIT;
