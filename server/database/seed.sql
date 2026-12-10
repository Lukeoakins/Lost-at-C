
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

-- ------------------------------------------------------------------------------------------------------
-- ------------------------------------------------------------------------------------------------------
-- ------------------------------------------------------------------------------------------------------
-- ------------------------------------------------------------------------------------------------------
INSERT INTO places (
    name, description, place_type, address, postcode,
    latitude, longitude,
    telephone, website, is_always_open
)
VALUES
(
    'Horniman Museum and Gardens',
    'Free museum and gardens with natural history, world cultures and musical instruments',
    'museum',
    '100 London Road, Forest Hill, London',
    'SE23 3PQ',
    51.4411, -0.0610,
    '020 8699 1872',
    'https://www.horniman.ac.uk/',
    false
),
(
    'London Transport Museum',
    'Museum of London''s urban transport history in Covent Garden',
    'museum',
    'Covent Garden Piazza, London',
    'WC2E 7BB',
    51.5122, -0.1213,
    NULL,
    'https://www.ltmuseum.co.uk/',
    false
),
(
    'National Army Museum',
    'Free museum covering the British Army from the 1600s to the present day',
    'museum',
    'Royal Hospital Road, Chelsea, London',
    'SW3 4HT',
    51.4871, -0.1618,
    '020 7730 0717',
    'https://www.nam.ac.uk/',
    false
),
(
    'IWM London',
    'Free museum about people''s experiences of war from the First World War to the present',
    'museum',
    'Lambeth Road, London',
    'SE1 6HZ',
    51.49615, -0.11287,
    '020 7416 5000',
    'https://www.iwm.org.uk/visits/iwm-london',
    false
),
(
    'London Museum Docklands',
    'Free museum in a historic warehouse covering the history of the port and river',
    'museum',
    'No. 1 Warehouse, West India Quay, London',
    'E14 4AL',
    51.5063, -0.0227,
    '020 7001 9844',
    'https://www.londonmuseum.org.uk/docklands/',
    false
),
(
    'V&A South Kensington',
    'Museum of art, design and performance',
    'museum',
    'Cromwell Road, South Kensington, London',
    'SW7 2RL',
    51.4966, -0.1722,
    NULL,
    'https://www.vam.ac.uk/southkensington',
    false
),
(
    'London Museum (Smithfield)',
    'Free museum of London''s history, opened at Smithfield in November 2026',
    'museum',
    'West Smithfield, London',
    'EC1A 9AG',
    51.5199, -0.1013,
    NULL,
    'https://www.londonmuseum.org.uk/',
    false
),
(
    'Wellcome Collection',
    'Free museum and library exploring health, medicine and human experience',
    'museum',
    '183 Euston Road, London',
    'NW1 2BE',
    51.5256, -0.1342,
    NULL,
    'https://wellcomecollection.org/',
    false
),
(
    'The Postal Museum',
    'Museum of postal history with the Mail Rail ride',
    'museum',
    '15-20 Phoenix Place, London',
    'WC1X 0DA',
    51.5237, -0.1150,
    NULL,
    'https://www.postalmuseum.org/',
    false
),
(
    'Diana, Princess of Wales Memorial Playground',
    'Inclusive playground in Kensington Gardens with a pirate galleon and sensory trail',
    'playground',
    'Broad Walk, Kensington Gardens, London',
    'W2 4RU',
    51.5085, -0.1885,
    '020 7298 2141',
    'https://www.royalparks.org.uk/visit/parks/kensington-gardens/diana-memorial-playground',
    false
);


-- 2. OPENING HOURS
-- Assumes day_of_week 1 = Monday ... 7 = Sunday (ISO). Change the NAM rows if your data uses 1 = Sunday.
-- Only places with hours confirmed on an official or listing page are included.
-- Not included (hours not confirmed): V&A, London Museum Smithfield, Wellcome, Postal Museum.
-- Diana Playground has seasonal hours, so it is left out too.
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
        ('Horniman Museum and Gardens', '10:00', '17:30'),
        ('London Transport Museum',     '10:00', '18:00'),
        ('IWM London',                  '10:00', '18:00'),
        ('London Museum Docklands',     '10:00', '17:00')
) AS h(name, open_t, close_t)
JOIN places p ON p.name = h.name
CROSS JOIN generate_series(1, 7) AS d;

-- National Army Museum: closed Mondays, Tue-Sun 10:00-17:30
INSERT INTO place_opening_hours (
    place_id, day_of_week, opening_time, closing_time
)
SELECT p.place_id, d, '10:00'::time, '17:30'::time
FROM places p
CROSS JOIN generate_series(2, 7) AS d
WHERE p.name = 'National Army Museum';


-- 3. LISTINGS FOR PLACES
-- Order: quiet, low_sensory, step_free, trained_staff, communication, small_group
-- true = the venue's own page states this provision.
-- false = not confirmed (NOT the same as "no").
-- quiet          : dedicated quiet room/space or regular quiet-hour sessions
-- low_sensory    : ear defenders, sensory kits or a sensory map offered
-- step_free      : step-free entrance and lift
-- trained_staff  : false everywhere, no source confirmed staff training
-- communication  : visual story, sensory map or hearing loops
-- small_group    : false everywhere, these are large venues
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
        ('Horniman Museum and Gardens',                  true,  true,  true,  false, true,  false),
        ('London Transport Museum',                      false, true,  false, false, true,  false),
        ('National Army Museum',                         false, true,  true,  false, true,  false),
        ('IWM London',                                   true,  true,  true,  false, false, false),
        ('London Museum Docklands',                      true,  true,  true,  false, true,  false),
        ('V&A South Kensington',                         true,  true,  true,  false, false, false),
        ('London Museum (Smithfield)',                   true,  true,  true,  false, false, false),
        ('Wellcome Collection',                          false, false, true,  false, true,  false),
        ('The Postal Museum',                            false, true,  false, false, true,  false),
        ('Diana, Princess of Wales Memorial Playground', false, false, false, false, false, false)
) AS v(name, q, s, a, t, c, g)
JOIN places p ON p.name = v.name;
    

INSERT INTO places (
    name, description, place_type, address, postcode,
    latitude, longitude,
    telephone, website, is_always_open
)
VALUES
(
    'London Zoo',
    'ZSL conservation zoo in Regent''s Park with relaxed tours and sensory and visual stories',
    'zoo',
    'Outer Circle, Regent''s Park, London',
    'NW1 4RY',
    51.5353, -0.1534,
    NULL,
    'https://www.londonzoo.org/plan-your-visit/accessibility',
    false
),
(
    'Kew Gardens',
    'Royal Botanic Gardens with a Children''s Garden and quiet sessions for SEND visitors',
    'park',
    'Kew, Richmond, London',
    'TW9 3AB',
    51.4787, -0.2956,
    '020 8332 5655',
    'https://www.kew.org/kew-gardens/families',
    false
),
(
    'WWT London Wetland Centre',
    '105-acre urban wetland reserve with a sensory map and quiet places',
    'park',
    'Queen Elizabeth''s Walk, Barnes, London',
    'SW13 9WT',
    51.4777, -0.2336,
    '020 8409 4400',
    'https://www.wwt.org.uk/wetland-centres/london/plan-your-visit/accessibility',
    false
),
(
    'Discover Children''s Story Centre',
    'Story centre for ages 0-11 with a story garden, sensory adapted sessions and a free SEND Saturday club',
    'arts_centre',
    '383-387 High Street, Stratford, London',
    'E15 4QZ',
    51.5405, 0.0001,
    '020 8536 5555',
    'https://discover.org.uk/access/',
    false
),
(
    'Vauxhall City Farm',
    'Community city farm with designated quiet spaces',
    'zoo',
    '165 Tyers Street, Vauxhall, London',
    'SE11 5HS',
    51.4857, -0.1224,
    '020 7582 4204',
    'https://www.vauxhallcityfarm.org/',
    false
),
(
    'Kentish Town City Farm',
    'London''s first city farm, offering education and outdoor therapy including for people with special needs',
    'zoo',
    '1 Cressfield Close, Kentish Town, London',
    'NW5 4BN',
    51.5527, -0.1471,
    NULL,
    'https://www.kcityfarm.org.uk/',
    false
),
(
    'Mudchute Park and Farm',
    'One of the largest city farms in London, with over 100 animals on the Isle of Dogs',
    'zoo',
    'Pier Street, Isle of Dogs, London',
    'E14 3HP',
    51.4930, -0.0111,
    '020 7515 5901',
    'https://www.mudchute.org/',
    false
),
(
    'Centre for Wildlife Gardening',
    'London Wildlife Trust site running free SEND nature sessions',
    'park',
    '28 Marsden Road, Peckham, London',
    'SE15 4EE',
    51.4673, -0.0602,
    NULL,
    'https://www.wildlondon.org.uk/',
    false
),
(
    'Camley Street Natural Park',
    'London Wildlife Trust nature reserve in King''s Cross with SEND nature discovery sessions',
    'park',
    '12 Camley Street, King''s Cross, London',
    'N1C 4PW',
    51.5368, -0.1269,
    '020 3897 6150',
    'https://www.wildlondon.org.uk/nature-reserves/camley-street-natural-park',
    false
),
(
    'Walthamstow Wetlands',
    'Large free nature reserve with a visitor centre in a Victorian engine house',
    'park',
    '2 Forest Road, Walthamstow, London',
    'N17 9NH',
    51.5859, -0.0555,
    NULL,
    'https://www.wildlondon.org.uk/',
    false
),
(
    'Woodberry Wetlands',
    'Nature reserve in Stoke Newington with level access paths',
    'park',
    'Bethune Road, Stoke Newington, London',
    'N16 5HQ',
    51.5712, -0.0933,
    NULL,
    'https://www.wildlondon.org.uk/',
    false
),
(
    'Polka Theatre',
    'Children''s theatre in Wimbledon offering relaxed performances since 2006',
    'arts_centre',
    '240 The Broadway, Wimbledon, London',
    'SW19 1SB',
    51.4217, -0.2056,
    '020 8543 4888',
    'https://polkatheatre.com/your-visit/access-support/',
    false
),
(
    'Unicorn Theatre',
    'Children''s theatre at London Bridge with relaxed performances and trained Access Assistants',
    'arts_centre',
    '147 Tooley Street, London',
    'SE1 2HZ',
    51.5047, -0.0824,
    NULL,
    'https://unicorntheatre.com/about/access',
    false
),
(
    'Little Angel Theatre',
    'Puppet theatre in Islington with relaxed and BSL performances',
    'arts_centre',
    '14 Dagmar Passage, Islington, London',
    'N1 2DN',
    51.5368, -0.1031,
    NULL,
    'https://www.littleangeltheatre.com/visiting-us/access/',
    false
),
(
    'Coram''s Fields',
    'Seven-acre park and playground in Bloomsbury with a sensory playground; adults only admitted with a child',
    'playground',
    '93 Guilford Street, London',
    'WC1N 1DN',
    51.5242, -0.1196,
    NULL,
    'https://coramsfields.org/',
    false
),
(
    'Golders Hill Park',
    'Park with a play area and small zoo on the edge of Hampstead Heath',
    'park',
    'West Heath Road, London',
    'NW11 7QP',
    51.5733, -0.1957,
    NULL,
    NULL,
    false
),
(
    'National Maritime Museum',
    'Free museum in Greenwich with sensory backpacks, ear defenders and sensory maps',
    'museum',
    'Romney Road, Greenwich, London',
    'SE10 9NF',
    51.4810, -0.0054,
    NULL,
    'https://www.rmg.co.uk/national-maritime-museum',
    false
),
(
    'Queen''s House',
    'Historic house and art gallery in Greenwich with a quiet space and sensory map',
    'museum',
    'Romney Road, Greenwich, London',
    'SE10 9NF',
    51.4808, -0.0094,
    NULL,
    'https://www.rmg.co.uk/plan-your-visit/accessibility-queens-house',
    false
),
(
    'Royal Observatory Greenwich',
    'Observatory and planetarium in Greenwich Park with ear defenders and a sensory map',
    'museum',
    'Blackheath Avenue, Greenwich Park, London',
    'SE10 8XJ',
    51.4769, -0.0005,
    NULL,
    'https://www.rmg.co.uk/plan-your-visit/accessibility-royal-observatory-greenwich',
    false
),
(
    'RAF Museum London',
    'Free aviation museum in Hendon, an Autism Friendly Award venue with quiet rooms',
    'museum',
    'Grahame Park Way, Hendon, London',
    'NW9 5LL',
    51.5953, -0.2432,
    '020 8205 2266',
    'https://www.rafmuseum.org.uk/london/plan-your-day/accessibility',
    false
);


-- 2. OPENING HOURS
-- Assumes day_of_week 1 = Monday ... 7 = Sunday (ISO), same as the previous script.
-- London Zoo, Camley Street and Walthamstow Wetlands use their current winter hours
-- (they change in spring), so update these when the season changes.
-- Not included (hours not confirmed or conflicting): Kew Gardens, WWT London Wetland Centre,
-- Discover Children's Story Centre, Vauxhall and Kentish Town city farms, the Wildlife Trust
-- sites other than Camley Street and Walthamstow, theatres, Coram's Fields, Golders Hill Park.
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
        ('London Zoo',                     '10:00', '16:00'),
        ('Mudchute Park and Farm',         '09:00', '17:00'),
        ('Camley Street Natural Park',     '10:00', '16:00'),
        ('Walthamstow Wetlands',           '09:30', '16:00'),
        ('National Maritime Museum',       '10:00', '17:00'),
        ('Queen''s House',                 '10:00', '17:00'),
        ('Royal Observatory Greenwich',    '10:00', '17:00'),
        ('RAF Museum London',              '10:00', '17:00')
) AS h(name, open_t, close_t)
JOIN places p ON p.name = h.name
CROSS JOIN generate_series(1, 7) AS d;


-- 3. LISTINGS FOR PLACES
-- Order: quiet, low_sensory, step_free, trained_staff, communication, small_group
-- true  = the venue's own page states this provision.
-- false = not confirmed (NOT the same as "no").
-- quiet          : dedicated quiet room/space, quiet sessions or designated quiet times
-- low_sensory    : ear defenders, sensory kits, sensory map or relaxed performances
-- step_free      : step-free access or lifts stated
-- trained_staff  : true only where staff autism-awareness training is stated
-- communication  : visual story, sensory map, BSL or hearing loops
-- small_group    : false everywhere (any small-capacity sessions are event-level)
-- Rows that are all false (Kentish Town City Farm, Mudchute, Centre for Wildlife Gardening,
-- Coram's Fields, Golders Hill Park) have no confirmed provision yet and need checking.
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
        ('London Zoo',                        true,  true,  false, false, true,  false),
        ('Kew Gardens',                       true,  true,  true,  false, true,  false),
        ('WWT London Wetland Centre',         true,  true,  true,  false, true,  false),
        ('Discover Children''s Story Centre', false, false, false, false, true,  false),
        ('Vauxhall City Farm',                true,  false, false, false, false, false),
        ('Kentish Town City Farm',            false, false, false, false, false, false),
        ('Mudchute Park and Farm',            false, false, false, false, false, false),
        ('Centre for Wildlife Gardening',     false, false, false, false, false, false),
        ('Camley Street Natural Park',        false, false, true,  false, false, false),
        ('Walthamstow Wetlands',              false, false, true,  false, false, false),
        ('Woodberry Wetlands',                false, false, true,  false, false, false),
        ('Polka Theatre',                     true,  true,  false, false, true,  false),
        ('Unicorn Theatre',                   false, true,  false, true,  true,  false),
        ('Little Angel Theatre',              false, true,  false, false, true,  false),
        ('Coram''s Fields',                   false, false, false, false, false, false),
        ('Golders Hill Park',                 false, false, false, false, false, false),
        ('National Maritime Museum',          true,  true,  true,  true,  true,  false),
        ('Queen''s House',                    true,  true,  false, false, true,  false),
        ('Royal Observatory Greenwich',       false, true,  false, true,  true,  false),
        ('RAF Museum London',                 true,  true,  true,  true,  true,  false)
) AS v(name, q, s, a, t, c, g)
JOIN places p ON p.name = v.name;


COMMIT;
