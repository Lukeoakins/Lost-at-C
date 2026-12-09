const placeController = require('../../../controllers/place')
const Place = require('../../../models/Place')

jest.mock('../../../database/connect', () => ({ query: jest.fn() }))
jest.mock('../../../models/Place')

const mockRes = () => {
  const res = {}
  res.status = jest.fn().mockReturnValue(res)
  res.json = jest.fn().mockReturnValue(res)
  return res
}

beforeEach(() => {
  jest.spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(() => jest.resetAllMocks())

describe('getAllPlaces', () => {
  it('returns 200 and all places', async () => {
    const places = [{ place_id: 1, name: 'Community Pool' }]
    Place.getAllPlaces.mockResolvedValueOnce(places)
    const res = mockRes()

    await placeController.getAllPlaces({}, res)

    expect(Place.getAllPlaces).toHaveBeenCalledTimes(1)
    expect(res.status).toHaveBeenCalledWith(200)
    expect(res.json).toHaveBeenCalledWith({ places })
  })

  it('returns 500 if retrieving places fails', async () => {
    Place.getAllPlaces.mockRejectedValueOnce(new Error('Database error'))
    const res = mockRes()

    await placeController.getAllPlaces({}, res)

    expect(res.status).toHaveBeenCalledWith(500)
    expect(res.json).toHaveBeenCalledWith({ error: 'Error retrieving places' })
  })
})