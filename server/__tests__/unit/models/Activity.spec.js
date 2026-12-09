const Activity = require('../../../models/Activity')
const db = require('../../../database/connect')

jest.mock('../../../database/connect', () => ({ query: jest.fn() }))

const rows = [
  {
    activity_id: 1,
    activity_name: 'Swimming',
    description: 'A family swimming session',
    activity_type: 'Sport',
    price: 5,
    currency: 'GBP',
    booking_url: 'https://example.com/book',
    age_min: 5,
    age_max: 12,
    place_id: 2,
    place_name: 'Community Pool',
    address: '1 High Street',
    latitude: 51.5,
    longitude: -0.1,
    postcode: 'SW1A 1AA',
    telephone: '01234567890',
    email: 'pool@example.com',
    website: 'https://example.com',
    day_of_week: 'Monday',
    session_id: 3,
    start_date: '2026-12-14',
    end_date: '2026-12-14',
    start_time: '10:00:00',
    end_time: '11:00:00',
    recurrence_rule: null,
    capacity: 10,
    activity_listing: null,
    place_listing: null
  }
]

afterEach(() => jest.resetAllMocks())

describe('Activity.getAllActivities', () => {
  it('returns all activity rows', async () => {
    db.query.mockResolvedValueOnce({ rows })

    const activities = await Activity.getAllActivities()

    expect(activities).toEqual(rows)
    expect(db.query).toHaveBeenCalledTimes(1)
    expect(db.query.mock.calls[0][0]).toContain('FROM activities a')
    expect(db.query.mock.calls[0][0]).toContain('JOIN places p')
  })

  it('returns an empty array when there are no activities', async () => {
    db.query.mockResolvedValueOnce({ rows: [] })

    expect(await Activity.getAllActivities()).toEqual([])
  })
})

describe('Activity.getActivityById', () => {
  it('returns the activity rows for the given ID', async () => {
    db.query.mockResolvedValueOnce({ rows })

    const activity = await Activity.getActivityById(1)

    expect(activity).toEqual(rows)
    expect(db.query).toHaveBeenCalledTimes(1)
    expect(db.query.mock.calls[0][0]).toContain('WHERE a.activity_id = $1')
    expect(db.query.mock.calls[0][1]).toEqual([1])
  })

  it('returns an empty array when the activity is not found', async () => {
    db.query.mockResolvedValueOnce({ rows: [] })

    expect(await Activity.getActivityById(99)).toEqual([])
    expect(db.query.mock.calls[0][1]).toEqual([99])
  })
})