const Place = require('../../../models/Place')
const db = require('../../../database/connect')

jest.mock('../../../database/connect', () => ({ query: jest.fn() }))

const rows = [
  {
    place_id: 1,
    name: 'Community Pool',
    address: '1 High Street',
    latitude: 51.5,
    longitude: -0.1,
    postcode: 'SW1A 1AA',
    telephone: '01234567890',
    email: 'pool@example.com',
    website: 'https://example.com',
    place_listing: null
  }
]

afterEach(() => jest.resetAllMocks())

describe('Place.getAllPlaces', () => {
  it('returns all places', async () => {
    db.query.mockResolvedValueOnce({ rows })

    const places = await Place.getAllPlaces()

    expect(places).toEqual(rows)
    expect(db.query).toHaveBeenCalledTimes(1)
    expect(db.query.mock.calls[0][0]).toContain('FROM places AS p')
    expect(db.query.mock.calls[0][0]).toContain('LEFT JOIN listings')
  })

  it('returns empty array when there are no places', async () => {
    db.query.mockResolvedValueOnce({ rows: [] })

    expect(await Place.getAllPlaces()).toEqual([])
  })
})