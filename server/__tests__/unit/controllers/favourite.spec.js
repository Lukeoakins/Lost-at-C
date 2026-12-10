const favouriteController = require('../../../controllers/favourite')
const Favourite = require('../../../models/Favourite')

jest.mock('../../../database/connect', () => ({ query: jest.fn() }))
jest.mock('../../../models/Favourite')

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

describe('addFavourite', () => {
  it('adds a favourite and returns 201', async () => {
    const favourite = { user_id: 1, activity_id: 2 }
    Favourite.addFavourite.mockResolvedValueOnce([favourite])
    const res = mockRes()

    await favouriteController.addFavourite(
      { params: { userId: '1', activityId: '2' } },
      res
    )

    expect(Favourite.addFavourite).toHaveBeenCalledWith('1', '2')
    expect(res.status).toHaveBeenCalledWith(201)
    expect(res.json).toHaveBeenCalledWith({ favourite })
  })

  it('returns 500 if adding the favourite fails', async () => {
    Favourite.addFavourite.mockRejectedValueOnce(new Error('Database error'))
    const res = mockRes()

    await favouriteController.addFavourite(
      { params: { userId: '1', activityId: '2' } },
      res
    )

    expect(res.status).toHaveBeenCalledWith(500)
    expect(res.json).toHaveBeenCalledWith({ error: 'Error adding favourite' })
  })
})

describe('getFavourites', () => {
  it('returns 200 and the user’s favourites', async () => {
    const favourites = [{ user_id: 1, activity_id: 2 }]
    Favourite.getFavouritesByUserId.mockResolvedValueOnce(favourites)
    const res = mockRes()

    await favouriteController.getFavourites({ params: { userId: '1' } }, res)

    expect(Favourite.getFavouritesByUserId).toHaveBeenCalledWith('1')
    expect(res.status).toHaveBeenCalledWith(200)
    expect(res.json).toHaveBeenCalledWith({ favourites })
  })

  it('returns 500 if retrieving favourites fails', async () => {
    Favourite.getFavouritesByUserId.mockRejectedValueOnce(new Error('Database error'))
    const res = mockRes()

    await favouriteController.getFavourites({ params: { userId: '1' } }, res)

    expect(res.status).toHaveBeenCalledWith(500)
    expect(res.json).toHaveBeenCalledWith({ error: 'Error retrieving favourites' })
  })
})

describe('deleteFavourite', () => {
  it('deletes a favourite and returns 200', async () => {
    const favourite = { user_id: 1, activity_id: 2 }
    Favourite.deleteFavourite.mockResolvedValueOnce([favourite])
    const res = mockRes()

    await favouriteController.deleteFavourite(
      { params: { userId: '1', activityId: '2' } },
      res
    )

    expect(Favourite.deleteFavourite).toHaveBeenCalledWith('1', '2')
    expect(res.status).toHaveBeenCalledWith(200)
    expect(res.json).toHaveBeenCalledWith({ favourite })
  })

  it('returns 404 if the favourite is not found', async () => {
    Favourite.deleteFavourite.mockResolvedValueOnce([])
    const res = mockRes()

    await favouriteController.deleteFavourite(
      { params: { userId: '1', activityId: '99' } },
      res
    )

    expect(Favourite.deleteFavourite).toHaveBeenCalledWith('1', '99')
    expect(res.status).toHaveBeenCalledWith(404)
    expect(res.json).toHaveBeenCalledWith({ error: 'Favourite not found' })
  })

})