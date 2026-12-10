const Favourite = require('../../../models/Favourite')
const db = require('../../../database/connect')

jest.mock('../../../database/connect', () => ({ query: jest.fn() }))

const favouriteRows = [
  { user_id: 1, activity_id: 2 }
]

const activityRows = [
  {
    user_id: 1,
    activity_id: 2,
    activity_name: 'Swimming',
    description: 'A family swimming session',
    activity_type: 'Sport',
    price: 5,
    currency: 'GBP',
    booking_url: 'https://example.com/book',
    age_min: 5,
    age_max: 12,
    place_id: 3,
    place_name: 'Community Pool',
    address: '1 High Street',
    latitude: 51.5,
    longitude: -0.1,
    postcode: 'SW1A 1AA',
    activity_listing: null,
    place_listing: null
  }
]

afterEach(() => jest.resetAllMocks())

describe('Favourite.addFavourite', () => {
  it('adds a favourite and returns the inserted row', async () => {
    db.query.mockResolvedValueOnce({ rows: favouriteRows })

    const result = await Favourite.addFavourite(1, 2)

    expect(result).toEqual(favouriteRows)
    expect(db.query).toHaveBeenCalledTimes(1)
    expect(db.query.mock.calls[0][0]).toContain('INSERT INTO favourites')
    expect(db.query.mock.calls[0][1]).toEqual([1, 2])
  })

  it('returns an empty array when no row is returned', async () => {
    db.query.mockResolvedValueOnce({ rows: [] })

    expect(await Favourite.addFavourite(1, 2)).toEqual([])
  })
})

describe('Favourite.deleteFavourite', () => {
  it('deletes a favourite and returns the deleted row', async () => {
    db.query.mockResolvedValueOnce({ rows: favouriteRows })

    const result = await Favourite.deleteFavourite(1, 2)

    expect(result).toEqual(favouriteRows)
    expect(db.query).toHaveBeenCalledTimes(1)
    expect(db.query.mock.calls[0][0]).toContain('DELETE FROM favourites')
    expect(db.query.mock.calls[0][1]).toEqual([1, 2])
  })

  it('returns an empty array when the favourite does not exist', async () => {
    db.query.mockResolvedValueOnce({ rows: [] })

    expect(await Favourite.deleteFavourite(1, 99)).toEqual([])
    expect(db.query.mock.calls[0][1]).toEqual([1, 99])
  })
})

describe('Favourite.getFavouritesByUserId', () => {
  it('returns the user’s favourites with activity details', async () => {
    db.query.mockResolvedValueOnce({ rows: activityRows })

    const result = await Favourite.getFavouritesByUserId(1)

    expect(result).toEqual(activityRows)
    expect(db.query).toHaveBeenCalledTimes(1)
    expect(db.query.mock.calls[0][0]).toContain('FROM favourites f')
    expect(db.query.mock.calls[0][0]).toContain('JOIN activities a')
    expect(db.query.mock.calls[0][0]).toContain('WHERE f.user_id = $1')
    expect(db.query.mock.calls[0][1]).toEqual([1])
  })

  it('returns an empty array when the user has no favourites', async () => {
    db.query.mockResolvedValueOnce({ rows: [] })

    expect(await Favourite.getFavouritesByUserId(1)).toEqual([])
    expect(db.query.mock.calls[0][1]).toEqual([1])
  })
})